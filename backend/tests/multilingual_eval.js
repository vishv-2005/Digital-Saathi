import { loadDigitalSaathiArticlesAdapter } from '../src/services/adapters.service.js';
import { cosineSimilarity, generateEmbedding } from '../src/services/embedding.service.js';
import { env } from '../src/config/env.js';

const CROSS_LINGUAL_CASES = [
  // EN -> HI (English questions retrieving Hindi documents)
  {
    id: 'en-hi-digital-arrest',
    direction: 'en->hi',
    topic: 'digital_arrest',
    targetLang: 'hi',
    expectedArticleId: 'art-digital-arrest-scam',
    query: 'Someone on a video call pretending to be police says I am under arrest and demands money',
  },
  {
    id: 'en-hi-upi',
    direction: 'en->hi',
    topic: 'upi_fraud',
    targetLang: 'hi',
    expectedArticleId: 'art-upi-safety',
    query: 'Do I need to enter my secret PIN to receive money via QR code?',
  },
  {
    id: 'en-hi-phishing',
    direction: 'en->hi',
    topic: 'phishing',
    targetLang: 'hi',
    expectedArticleId: 'art-phishing-messages',
    query: 'Fake SMS saying my account will be blocked if I do not click a link',
  },
  {
    id: 'en-hi-otp',
    direction: 'en->hi',
    topic: 'otp_fraud',
    targetLang: 'hi',
    expectedArticleId: 'art-upi-safety',
    query: 'Why should we never share a one-time verification code sent to our phone?',
  },

  // HI -> EN (Hindi questions retrieving English documents)
  {
    id: 'hi-en-digital-arrest',
    direction: 'hi->en',
    topic: 'digital_arrest',
    targetLang: 'en',
    expectedArticleId: 'art-digital-arrest-scam',
    query: 'नकली पुलिस वीडियो कॉल पर डराकर पैसे मांग रही है, क्या यह असली गिरफ्तारी है?',
  },
  {
    id: 'hi-en-upi',
    direction: 'hi->en',
    topic: 'upi_fraud',
    targetLang: 'en',
    expectedArticleId: 'art-upi-safety',
    query: 'पैसे प्राप्त करने के लिए क्या मुझे UPI पिन डालना पड़ता है?',
  },
  {
    id: 'hi-en-phishing',
    direction: 'hi->en',
    topic: 'phishing',
    targetLang: 'en',
    expectedArticleId: 'art-phishing-messages',
    query: 'इनाम जीतने का नकली संदेश और खतरनाक लिंक कैसे पहचानें?',
  },
  {
    id: 'hi-en-otp',
    direction: 'hi->en',
    topic: 'otp_fraud',
    targetLang: 'en',
    expectedArticleId: 'art-upi-safety',
    query: 'किसी अनजान व्यक्ति को फोन पर आया वन-टाइम कोड क्यों नहीं बताना चाहिए?',
  },

  // GU -> EN (Gujarati questions retrieving English documents)
  {
    id: 'gu-en-digital-arrest',
    direction: 'gu->en',
    topic: 'digital_arrest',
    targetLang: 'en',
    expectedArticleId: 'art-digital-arrest-scam',
    query: 'વીડિયો કોલ પર નકલી પોલીસ ધમકી આપીને પૈસા માંગે તો શું કરવું?',
  },
  {
    id: 'gu-en-upi',
    direction: 'gu->en',
    topic: 'upi_fraud',
    targetLang: 'en',
    expectedArticleId: 'art-upi-safety',
    query: 'પૈસા મેળવવા માટે QR કોડ સ્કેન કરીને પિન નાખવો જરૂરી છે?',
  },
  {
    id: 'gu-en-phishing',
    direction: 'gu->en',
    topic: 'phishing',
    targetLang: 'en',
    expectedArticleId: 'art-phishing-messages',
    query: 'ખોટી લિંક અને ઈનામની લાલચ આપતા મેસેજથી કેવી રીતે બચવું?',
  },
  {
    id: 'gu-en-otp',
    direction: 'gu->en',
    topic: 'otp_fraud',
    targetLang: 'en',
    expectedArticleId: 'art-upi-safety',
    query: 'ફોન પર આવેલો વન ટાઈમ કોડ બીજાને કેમ ન આપવો જોઈએ?',
  },

  // EN -> GU (English questions retrieving Gujarati documents)
  {
    id: 'en-gu-digital-arrest',
    direction: 'en->gu',
    topic: 'digital_arrest',
    targetLang: 'gu',
    expectedArticleId: 'art-digital-arrest-scam',
    query: 'Fake CBI officer threatening arrest over Skype or WhatsApp video call',
  },
  {
    id: 'en-gu-upi',
    direction: 'en->gu',
    topic: 'upi_fraud',
    targetLang: 'gu',
    expectedArticleId: 'art-upi-safety',
    query: 'Can scanning a payment QR code steal money from my bank account?',
  },
  {
    id: 'en-gu-phishing',
    direction: 'en->gu',
    topic: 'phishing',
    targetLang: 'gu',
    expectedArticleId: 'art-phishing-messages',
    query: 'How to spot fraudulent links in emails or text messages',
  },
  {
    id: 'en-gu-otp',
    direction: 'en->gu',
    topic: 'otp_fraud',
    targetLang: 'gu',
    expectedArticleId: 'art-upi-safety',
    query: 'Scammer asking for my verification code on phone',
  },
];

const SAME_LANG_AND_ROBUSTNESS_CASES = [
  // Same-language paraphrased (different wording, no exact title match)
  {
    id: 'paraphrase-en-digital-arrest',
    direction: 'en->en (paraphrase)',
    topic: 'digital_arrest',
    targetLang: 'en',
    expectedArticleId: 'art-digital-arrest-scam',
    query: 'Impersonators dressed as law enforcement officers intimidating citizens via webcam for ransom',
  },
  {
    id: 'paraphrase-hi-phishing',
    direction: 'hi->hi (paraphrase)',
    topic: 'phishing',
    targetLang: 'hi',
    expectedArticleId: 'art-phishing-messages',
    query: 'धोखेबाज लोग लालच भरी वेबसाइट भेजकर निजी जानकारी कैसे चुराते हैं?',
  },
  {
    id: 'paraphrase-gu-upi',
    direction: 'gu->gu (paraphrase)',
    topic: 'upi_fraud',
    targetLang: 'gu',
    expectedArticleId: 'art-upi-safety',
    query: 'ડિજિટલ વોલેટ દ્વારા છેતરપિંડીથી બચવા માટે શું સાવચેતી રાખવી?',
  },

  // Typos and simple spelling variations
  {
    id: 'typo-en-digital-arrest',
    direction: 'en->en (typo)',
    topic: 'digital_arrest',
    targetLang: 'en',
    expectedArticleId: 'art-digital-arrest-scam',
    query: 'digtal arst scamm fak polce video cal',
  },
  {
    id: 'typo-en-phishing',
    direction: 'en->en (typo)',
    topic: 'phishing',
    targetLang: 'en',
    expectedArticleId: 'art-phishing-messages',
    query: 'pishing mesage suspecious link prize lotery',
  },
  {
    id: 'typo-en-upi-otp',
    direction: 'en->en (typo)',
    topic: 'upi_fraud',
    targetLang: 'en',
    expectedArticleId: 'art-upi-safety',
    query: 'upii frad otpp sharng qr cod scam',
  },
  {
    id: 'typo-hi-digital-arrest',
    direction: 'hi->hi (typo)',
    topic: 'digital_arrest',
    targetLang: 'hi',
    expectedArticleId: 'art-digital-arrest-scam',
    query: 'डिजिटल अरेसट नकली पुलस विडियो काल धोखा',
  },
  {
    id: 'typo-gu-upi',
    direction: 'gu->gu (typo)',
    topic: 'upi_fraud',
    targetLang: 'gu',
    expectedArticleId: 'art-upi-safety',
    query: 'યુપીઆઈ પિન ઓટીપી છેતરપિંડી સુરક્ષા',
  },
];

async function evaluateProvider(articles, cases, providerConfig) {
  const docEmbeddings = [];
  for (const doc of articles) {
    const res = await generateEmbedding(`${doc.title}. ${doc.raw_text}`, {
      ...providerConfig,
      taskType: 'RETRIEVAL_DOCUMENT',
    });
    docEmbeddings.push({
      articleId: doc.metadata.articleId,
      lang: doc.original_language,
      title: doc.title,
      embedding: res.embedding,
      model: res.model,
      dimensions: res.dimensions,
    });
  }

  const results = [];
  for (const tc of cases) {
    const qRes = await generateEmbedding(tc.query, {
      ...providerConfig,
      taskType: 'RETRIEVAL_QUERY',
    });
    const pool = docEmbeddings.filter((d) => d.lang === tc.targetLang);
    const ranked = pool
      .map((d) => ({
        articleId: d.articleId,
        title: d.title,
        score: cosineSimilarity(qRes.embedding, d.embedding),
      }))
      .sort((a, b) => b.score - a.score);

    const top1 = ranked[0]?.articleId === tc.expectedArticleId;
    const top3 = ranked.slice(0, 3).some((r) => r.articleId === tc.expectedArticleId);
    results.push({
      ...tc,
      top1,
      top3,
      predictedTop1: ranked[0]?.articleId,
      top1Score: Number((ranked[0]?.score ?? 0).toFixed(4)),
    });
  }

  return {
    model: docEmbeddings[0]?.model,
    dimensions: docEmbeddings[0]?.dimensions,
    results,
  };
}

function summarize(label, evalOut) {
  const { results, model, dimensions } = evalOut;
  const total = results.length;
  const top1Pass = results.filter((r) => r.top1).length;
  const top3Pass = results.filter((r) => r.top3).length;

  const byDirection = {};
  for (const r of results) {
    byDirection[r.direction] ??= { total: 0, top1: 0, top3: 0 };
    byDirection[r.direction].total++;
    if (r.top1) byDirection[r.direction].top1++;
    if (r.top3) byDirection[r.direction].top3++;
  }

  console.log(`\n=== ${label} (${model}, ${dimensions}d) ===`);
  console.log(`Overall Top-1: ${top1Pass}/${total} (${((top1Pass / total) * 100).toFixed(1)}%)`);
  console.log(`Overall Top-3: ${top3Pass}/${total} (${((top3Pass / total) * 100).toFixed(1)}%)`);
  console.log('By Direction:');
  for (const [dir, stats] of Object.entries(byDirection)) {
    console.log(
      `  ${dir.padEnd(22)} Top-1: ${stats.top1}/${stats.total} (${((stats.top1 / stats.total) * 100).toFixed(0)}%) | Top-3: ${stats.top3}/${stats.total}`
    );
  }
  const misses = results.filter((r) => !r.top1);
  if (misses.length > 0) {
    console.log('Top-1 Misses:', misses.map((m) => `${m.id} (got ${m.predictedTop1}, score=${m.top1Score})`));
  }
}

async function main() {
  const articles = await loadDigitalSaathiArticlesAdapter();
  const allCases = [...CROSS_LINGUAL_CASES, ...SAME_LANG_AND_ROBUSTNESS_CASES];

  console.log(`Loaded ${articles.length} article records across EN/HI/GU.`);
  console.log(`Running ${allCases.length} multilingual retrieval test cases...`);

  const localOut = await evaluateProvider(articles, allCases, {
    provider: 'local',
    dimensions: 384,
  });
  summarize('Local Hash Baseline', localOut);

  const geminiOut = await evaluateProvider(articles, allCases, {
    provider: 'gemini',
    model: env.embeddingModel || 'gemini-embedding-001',
    dimensions: env.embeddingDimensions || 384,
    apiKey: env.embeddingApiKey || env.aiApiKey,
  });
  summarize('Gemini Semantic Embeddings', geminiOut);
}

main().catch((err) => {
  console.error('Multilingual evaluation failed:', err);
  process.exit(1);
});
