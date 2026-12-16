import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { parseRssFeed, stripHtml } from './parsers.service.js';
import { detectLanguage } from './retrieval.service.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function safeFetchText(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.status = res.status;
      throw err;
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

const GDELT_COOLDOWN_MS = 5200;
let lastGdeltRequestAt = 0;
const inFlightGdeltRequests = new Map();
const gdeltCache = new Map();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function loadDigitalSaathiArticlesAdapter() {
  const articlesPath = path.resolve(__dirname, '../../../src/data/articles.js');
  const mod = await import(pathToFileURL(articlesPath).href);
  const articles = mod.kidsArticles || [];

  const records = [];
  const reportingGuides = [
    {
      external_id: 'ds-scam-reporting-guide:en',
      category_id: 'safety',
      title: 'Steps to Report a Cyber Scam or Online Fraud (Helpline 1930)',
      summary: 'Step-by-step instructions to stop cyber fraud, preserve evidence, call 1930, and report on cybercrime.gov.in.',
      raw_text:
        'Steps to report a scam or cyber fraud safely: Step 1: Stop replying immediately and never share OTPs, UPI PINs, passwords, or remote-access codes. Step 2: If money or a bank card is involved, call your bank official helpline immediately to freeze your card or UPI account. Step 3: Call the National Cybercrime Helpline 1930 right away to help block fraudulent money transfers. Step 4: File a complaint online at cybercrime.gov.in with screenshots, transaction IDs, UTR numbers, phone numbers, and suspicious URLs. Step 5: Preserve all evidence such as chat logs and SMS, inform a parent, guardian, or teacher if you are a student, and change compromised passwords.',
      source_url: 'https://cybercrime.gov.in/',
      original_language: 'en',
    },
    {
      external_id: 'ds-scam-reporting-guide:hi',
      category_id: 'safety',
      title: 'साइबर धोखाधड़ी (स्कैम) की रिपोर्ट करने के चरण (हेल्पलाइन 1930)',
      summary: 'साइबर ठगी रोकने, सबूत सहेजने, 1930 पर कॉल करने और cybercrime.gov.in पर शिकायत दर्ज करने के चरण।',
      raw_text:
        'स्कैम या साइबर धोखाधड़ी की रिपोर्ट करने के चरण: 1) तुरंत जवाब देना बंद करें और कभी OTP, UPI पिन या पासवर्ड साझा न करें। 2) यदि पैसे कटे हैं तो कार्ड या UPI ब्लॉक करने के लिए तुरंत अपने बैंक को कॉल करें। 3) राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 पर तुरंत कॉल करें। 4) cybercrime.gov.in पर स्क्रीनशॉट, ट्रांज़ैक्शन ID/UTR, फोन नंबर और संदिग्ध लिंक के साथ शिकायत दर्ज करें। 5) चैट व SMS के सबूत सुरक्षित रखें, माता-पिता या शिक्षक को बताएं और पासवर्ड बदलें।',
      source_url: 'https://cybercrime.gov.in/',
      original_language: 'hi',
    },
    {
      external_id: 'ds-scam-reporting-guide:gu',
      category_id: 'safety',
      title: 'સાયબર છેતરપિંડી (સ્કેમ) ની ફરિયાદ કરવાના પગલાં (હેલ્પલાઇન 1930)',
      summary: 'સાયબર છેતરપિંડી અટકાવવા, પુરાવા સાચવવા, 1930 પર કોલ કરવા અને cybercrime.gov.in પર ફરિયાદ કરવાના પગલાં.',
      raw_text:
        'સ્કેમ કે સાયબર છેતરપિંડીની ફરિયાદ કરવાના પગલાં: 1) તરત વાત બંધ કરો અને ક્યારેય OTP, UPI પિન કે પાસવર્ડ શેર ન કરો. 2) જો પૈસા કપાયા હોય તો કાર્ડ કે UPI બ્લોક કરવા તરત તમારી બેંકને ફોન કરો. 3) રાષ્ટ્રીય સાયબર ક્રાઇમ હેલ્પલાઇન 1930 પર તરત કોલ કરો. 4) cybercrime.gov.in પર સ્ક્રીનશોટ, ટ્રાન્ઝેક્શન ID/UTR, ફોન નંબર અને શંકાસ્પદ લિંક સાથે ફરિયાદ કરો. 5) ચેટ અને SMS ના પુરાવા સાચવો, માતા-પિતા કે શિક્ષકને જણાવો અને પાસવર્ડ બદલો.',
      source_url: 'https://cybercrime.gov.in/',
      original_language: 'gu',
    },
  ];

  for (const guide of reportingGuides) {
    records.push({
      ...guide,
      source_id: 'src-digital-saathi-articles',
      source_type: 'educational_article',
      audience: 'kids',
      published_at: new Date().toISOString(),
      page_count: 1,
      autoApprove: true,
      metadata: {
        sourceReference: 'Digital Shaathi Safety Guide & I4C 1930',
      },
    });
  }

  for (const art of articles) {
    for (const lang of ['en', 'hi', 'gu']) {
      const c = art[lang];
      if (!c) continue;
      const fullText = [
        c.title,
        c.intro,
        c.explanation,
        c.illustratedExample,
        ...(c.realWorldExamples || []),
        ...(c.safetyInstructions || []),
        ...(c.keyTakeaways || []),
      ]
        .filter(Boolean)
        .join(' ');

      records.push({
        external_id: `${art.id}:${lang}`,
        source_id: 'src-digital-saathi-articles',
        source_type: 'educational_article',
        category_id: art.categoryId,
        title: c.title,
        summary: c.intro,
        raw_text: fullText,
        source_url: `https://digitalsaathi.local/kids/articles/${art.id}?lang=${lang}`,
        original_language: lang,
        audience: 'kids',
        published_at: art.verifiedAt ? new Date(art.verifiedAt).toISOString() : new Date().toISOString(),
        page_count: 1,
        autoApprove: true, // Authored & verified Digital Shaathi curriculum
        metadata: {
          articleId: art.id,
          relatedLessonId: art.relatedLessonId || 1,
          sourceReference: art.sourceReference || 'Digital Shaathi Curriculum',
          verifiedAt: art.verifiedAt || null,
        },
      });
    }
  }
  return records;
}

export async function fetchPibRssAdapter({ url = 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3' } = {}) {
  const xml = await safeFetchText(url);
  const items = parseRssFeed(xml);
  const retrievedAt = new Date().toISOString();
  return items.slice(0, 10).map((item) => ({
    ...item,
    source_id: 'src-pib-rss',
    source_name: 'Press Information Bureau (PIB) RSS',
    source_type: 'news_report',
    original_language: detectLanguage(`${item.title} ${item.raw_text}`, 'en'),
    audience: 'kids',
    retrieved_at: item.retrieved_at || retrievedAt,
    autoApprove: false, // Must undergo human review
    metadata: {
      isLiveFeed: true,
      sourceKind: 'news_report',
      hasExplicitPubDate: Boolean(item.published_at),
    },
  }));
}

export async function fetchGdeltNewsAdapter({
  query = '(cyber safety OR digital literacy OR UPI fraud) sourcelang:eng',
} = {}) {
  if (inFlightGdeltRequests.has(query)) {
    return inFlightGdeltRequests.get(query);
  }

  const run = async () => {
    const endpoint = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(
      query
    )}&mode=ArtList&maxrecords=8&format=json`;

    let lastErr = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const waitMs = GDELT_COOLDOWN_MS - (Date.now() - lastGdeltRequestAt);
      if (waitMs > 0) await sleep(waitMs);
      lastGdeltRequestAt = Date.now();

      try {
        const raw = await safeFetchText(endpoint, 10000);
        const data = JSON.parse(raw);
        const articles = data?.articles || [];
        const retrievedAt = new Date().toISOString();
        const normalized = articles.map((a) => ({
          external_id: a.url,
          source_id: 'src-gdelt-news',
          source_name: 'GDELT Cyber Safety News API',
          source_type: 'news_report',
          title: stripHtml(a.title || 'Cyber Safety News'),
          summary: stripHtml(a.title || ''),
          raw_text: `${stripHtml(a.title || '')} (Source domain: ${a.domain || 'news'})`,
          source_url: a.url,
          original_language: 'en',
          audience: 'kids',
          retrieved_at: retrievedAt,
          published_at: a.seendate
            ? new Date(
                a.seendate.replace(
                  /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/,
                  '$1-$2-$3T$4:$5:$6Z'
                )
              ).toISOString()
            : null,
          autoApprove: false, // Unreviewed news must never auto-enter trusted RAG index
          metadata: {
            isLiveFeed: true,
            sourceKind: 'news_report',
            cached: false,
          },
        }));
        gdeltCache.set(query, normalized);
        return normalized;
      } catch (err) {
        lastErr = err;
        const retryable = err.status === 429 || (err.status >= 500 && err.status < 600) || err.name === 'AbortError';
        if (!retryable || attempt === 2) break;
        await sleep(Math.min(10000, 1500 * Math.pow(2, attempt)));
      }
    }

    if (gdeltCache.has(query)) {
      return gdeltCache.get(query).map((item) => ({
        ...item,
        metadata: { ...item.metadata, cached: true },
      }));
    }
    throw lastErr;
  };

  const promise = run().finally(() => {
    inFlightGdeltRequests.delete(query);
  });
  inFlightGdeltRequests.set(query, promise);
  return promise;
}

export async function fetchI4cAdvisoriesAdapter({ permittedFeedUrl = null } = {}) {
  const retrievedAt = new Date().toISOString();
  if (permittedFeedUrl) {
    const raw = await safeFetchText(permittedFeedUrl);
    const items = parseRssFeed(raw);
    return items.map((item) => ({
      ...item,
      source_id: 'src-i4c-advisories',
      source_name: 'I4C (Indian Cyber Crime Coordination Centre)',
      source_type: 'official_advisory',
      original_language: detectLanguage(`${item.title} ${item.raw_text}`, 'en'),
      audience: 'kids',
      retrieved_at: item.retrieved_at || retrievedAt,
      autoApprove: false,
      metadata: { isLiveFeed: true, sourceKind: 'official_advisory' },
    }));
  }

  // Verified public-awareness baseline reference when no machine-readable official RSS feed is available
  return [
    {
      external_id: 'i4c-helpline-1930',
      source_id: 'src-i4c-advisories',
      source_name: 'I4C (Indian Cyber Crime Coordination Centre)',
      source_type: 'official_advisory',
      category_id: 'safety',
      title: 'I4C National Cybercrime Reporting Portal & Helpline 1930',
      summary: 'Official citizen reporting channel for cyber fraud and online harassment in India.',
      raw_text:
        'Indian Cyber Crime Coordination Centre (I4C) operates the National Cybercrime Reporting Portal at cybercrime.gov.in and the toll-free helpline 1930. Children who encounter suspicious messages, cyberbullying, or online fraud should immediately inform a parent, guardian, or teacher so an adult can report the incident safely.',
      source_url: 'https://cybercrime.gov.in/',
      original_language: 'en',
      audience: 'kids',
      retrieved_at: retrievedAt,
      published_at: null,
      autoApprove: false,
      metadata: {
        isLiveFeed: false,
        sourceKind: 'verified_baseline_reference',
      },
    },
  ];
}

export async function fetchCertInAdvisoriesAdapter({ permittedFeedUrl = null } = {}) {
  const retrievedAt = new Date().toISOString();
  if (permittedFeedUrl) {
    const raw = await safeFetchText(permittedFeedUrl);
    const items = parseRssFeed(raw);
    return items.map((item) => ({
      ...item,
      source_id: 'src-certin-advisories',
      source_name: 'CERT-In (Indian Computer Emergency Response Team)',
      source_type: 'official_advisory',
      original_language: detectLanguage(`${item.title} ${item.raw_text}`, 'en'),
      audience: 'kids',
      retrieved_at: item.retrieved_at || retrievedAt,
      autoApprove: false,
      metadata: { isLiveFeed: true, sourceKind: 'official_advisory' },
    }));
  }

  return [
    {
      external_id: 'certin-safe-devices',
      source_id: 'src-certin-advisories',
      source_name: 'CERT-In (Indian Computer Emergency Response Team)',
      source_type: 'official_advisory',
      category_id: 'smartphone',
      title: 'CERT-In Advisory: Keep Apps & Devices Updated and Avoid Unknown Links',
      summary: 'Security guidance on updating software, checking permissions, and avoiding phishing links.',
      raw_text:
        'CERT-In recommends keeping smartphone and browser software updated, installing applications only from official app stores, reviewing app permissions carefully, and never clicking shortened or suspicious links in SMS, email, or messaging apps.',
      source_url: 'https://www.cert-in.org.in/',
      original_language: 'en',
      audience: 'kids',
      retrieved_at: retrievedAt,
      published_at: null,
      autoApprove: false,
      metadata: {
        isLiveFeed: false,
        sourceKind: 'verified_baseline_reference',
      },
    },
  ];
}
