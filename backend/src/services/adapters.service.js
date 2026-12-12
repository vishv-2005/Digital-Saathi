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
        autoApprove: true, // Authored & verified Digital Saathi curriculum
        metadata: {
          articleId: art.id,
          relatedLessonId: art.relatedLessonId || 1,
          sourceReference: art.sourceReference || 'Digital Saathi Curriculum',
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
