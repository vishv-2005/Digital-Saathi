import { env } from '../config/env.js';
import { isDbConfigured } from '../config/db.js';
import {
  getApprovedChunksWithDocuments,
  hybridSearchApprovedChunks,
} from '../models/knowledge.model.js';
import { cosineSimilarity, generateEmbedding } from './embedding.service.js';

export function detectLanguage(text = '', preferred = 'en') {
  const s = String(text || '');
  if (/[\u0A80-\u0AFF]/.test(s)) return 'gu';
  if (/[\u0900-\u097F]/.test(s)) return 'hi';
  return ['en', 'hi', 'gu'].includes(preferred) ? preferred : 'en';
}

export function identifyIntentAndCategory(queryText = '') {
  const q = String(queryText || '').toLowerCase();

  // Cross-lingual keyword matching (EN + HI + GU)
  if (
    /(report|complaint|helpline|1930|cyber\s*crime|steps?|freeze|stolen|hacked|रिपोर्ट|शिकायत|ફરિયાદ)/.test(q) &&
    /(scam|scanm|fraud|cyber|phish|upi|money|bank|hack|arrest|fake|धोखा|ठगी|છેતરપિંડી|સાયબર|साइबर)/.test(q)
  ) {
    return { intent: 'scam_reporting', category: 'safety', relatedLessonIndex: 3 };
  }
  if (/upi|pay|qr|pin|otp|bank|refund|पेमेंट|पैसे|भुगतान|પૈસા|ચુકવણી|પેમેન્ટ/.test(q)) {
    return { intent: 'digital_payment_safety', category: 'payments', relatedLessonIndex: 6 };
  }
  if (/password|passphrase|lock|પાસવર્ડ|पासवर्ड/.test(q)) {
    return { intent: 'password_security', category: 'safety', relatedLessonIndex: 2 };
  }
  if (/digital\s*arrest|डिजिटल\s*अरेस्ट|ડિજિટલ\s*અરેસ્ટ|scam|phishing|fake|prize|lottery|link|છેતરપિંડી|ઈનામ|धोखा|इनाम|फ़िशिंग/.test(q)) {
    return { intent: 'scam_identification', category: 'safety', relatedLessonIndex: 3 };
  }
  if (/smartphone|phone|app|permission|wifi|wi-fi|apk|malware|virus|સ્માર્ટફોન|પરવાનગી|स्मार्टफोन|अनुमति/.test(q)) {
    return { intent: 'smartphone_basics', category: 'smartphone', relatedLessonIndex: 0 };
  }
  if (/game|gaming|coins|gems|ગેમ|ગેમિંગ|गेम|गेमिंग/.test(q)) {
    return { intent: 'gaming_safety', category: 'gaming', relatedLessonIndex: 5 };
  }
  if (/social|bully|footprint|instagram|whatsapp|facebook|hack|hacked|spam|સોશિયલ|सोशल/.test(q)) {
    return { intent: 'social_media_safety', category: 'social', relatedLessonIndex: 4 };
  }
  if (/ai|deepfake|bot|robot|artificial/.test(q)) {
    return { intent: 'ai_awareness', category: 'ai', relatedLessonIndex: 7 };
  }
  if (/digilocker|aadhaar|umang|1930|cybercrime|government|सरकारी|સરકારી/.test(q)) {
    return { intent: 'government_digital_services', category: 'safety', relatedLessonIndex: 0 };
  }
  return { intent: 'general_digital_literacy', category: 'all', relatedLessonIndex: 0 };
}

function isDocumentCurrent(doc) {
  if (!doc || doc.verification_status !== 'approved') return false;
  const now = Date.now();
  if (doc.expires_at && new Date(doc.expires_at).getTime() < now) return false;
  if (doc.published_at) {
    const ageDays = (now - new Date(doc.published_at).getTime()) / (1000 * 60 * 60 * 24);
    if (ageDays > env.maxDocumentAgeDays) return false;
  }
  return true;
}

const STOP_WORDS = new Set([
  'what', 'is', 'the', 'of', 'a', 'an', 'in', 'on', 'to', 'for', 'and', 'or', 'how', 'do', 'i',
  'can', 'are', 'my', 'your', 'with', 'that', 'this', 'it', 'be', 'from', 'by', 'at', 'as', 'about', 'tell',
  'make', 'made', 'create', 'give', 'take', 'get', 'got', 'have', 'has', 'had', 'use', 'used', 'using',
  'want', 'need', 'like', 'know', 'please', 'someone', 'something', 'anything', 'thing', 'things', 'way', 'ways',
  'good', 'best', 'will', 'would', 'could', 'should', 'when', 'where', 'why', 'who', 'which', 'me', 'you',
  'क्या', 'है', 'हैं', 'और', 'के', 'का', 'की', 'को', 'में', 'से', 'पर', 'कैसे', 'मुझे', 'बारे', 'बताएं', 'बताओ', 'करें', 'यह', 'वह', 'ये', 'बनाएं', 'बनाना',
  'શું', 'છે', 'અને', 'ના', 'ની', 'નો', 'ને', 'માં', 'થી', 'પર', 'કેવી', 'રીતે', 'મને', 'વિશે', 'કહો', 'કરો', 'માટે', 'આ', 'તે', 'બનાવવું',
]);

function computeKeywordScore(queryText, chunkText, title = '') {
  const qTokens = String(queryText || '')
    .toLowerCase()
    .split(/[\s,.;:!?()[\]{}"'\/\\|]+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
  if (qTokens.length === 0) return 0;

  const targetTokens = new Set(
    `${title} ${chunkText}`
      .toLowerCase()
      .split(/[\s,.;:!?()[\]{}"'\/\\|]+/)
      .filter(Boolean)
  );
  let hits = 0;
  for (const tok of qTokens) {
    if (targetTokens.has(tok)) hits++;
  }
  return hits / qTokens.length;
}

function stripStopWordsForFts(queryText) {
  const tokens = String(queryText || '')
    .toLowerCase()
    .split(/[\s,.;:!?()[\]{}"'\/\\|]+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
  return tokens.join(' ').trim();
}

export async function hybridRetrieve({
  query,
  language = 'en',
  audience = 'kids',
  category = 'all',
  topK = 4,
}) {
  const cleanQuery = String(query || '').trim();
  if (!cleanQuery || cleanQuery.length < 2) {
    return { results: [], detectedLanguage: language, intentInfo: identifyIntentAndCategory('') };
  }

  const detectedLanguage = detectLanguage(cleanQuery, language);
  const intentInfo = identifyIntentAndCategory(cleanQuery);
  const targetCategory = category !== 'all' ? category : intentInfo.category;

  const queryEmb = await generateEmbedding(cleanQuery, {
    taskType: 'RETRIEVAL_QUERY',
  });
  const wVec = env.retrievalVectorWeight;
  const wFts = env.retrievalFtsWeight;

  let candidates = [];
  if (isDbConfigured()) {
    const ftsQueryText = stripStopWordsForFts(cleanQuery) || cleanQuery;
    const sqlRows = await hybridSearchApprovedChunks({
      queryText: ftsQueryText,
      queryEmbedding: queryEmb.embedding,
      maxAgeDays: env.maxDocumentAgeDays,
      vectorWeight: wVec,
      ftsWeight: wFts,
      limit: Math.max(20, topK * 5),
    });
    candidates = sqlRows.map((r) => ({
      chunkId: r.chunk_id,
      documentId: r.document_id,
      title: r.title,
      docType: r.doc_type,
      categoryId: r.category_id,
      sourceUrl: r.source_url,
      sourceId: r.source_id,
      language: r.language_code,
      pageNumber: r.page_number || 1,
      publishedAt: r.published_at,
      chunkText: r.chunk_text,
      audience: r.audience,
      vecScore: Math.max(0, Number(r.vector_score) || 0),
      ftsScore: Math.max(
        Number(r.fts_score) || 0,
        computeKeywordScore(cleanQuery, r.chunk_text, r.title)
      ),
    }));
  } else {
    const allApproved = await getApprovedChunksWithDocuments();
    const currentChunks = allApproved.filter((item) => isDocumentCurrent(item.document));
    candidates = currentChunks.map((item) => ({
      chunkId: item.id,
      documentId: item.document_id,
      title: item.document.title,
      docType: item.document.doc_type,
      categoryId: item.document.category_id,
      sourceUrl: item.document.source_url,
      sourceId: item.document.source_id,
      language: item.language_code,
      pageNumber: item.page_number || 1,
      publishedAt: item.document.published_at,
      chunkText: item.chunk_text,
      audience: item.document.audience,
      vecScore: Math.max(0, cosineSimilarity(queryEmb.embedding, item.embedding)),
      ftsScore: computeKeywordScore(cleanQuery, item.chunk_text, item.document.title),
    }));
  }

  const scored = candidates.map((c) => {
    const baseRelevance = c.vecScore * wVec + c.ftsScore * wFts;

    // Modest metadata reranking boosts only apply when genuine semantic or keyword relevance is present
    let boost = 0;
    if (c.ftsScore >= 0.30 || c.vecScore >= 0.52) {
      if (c.language === detectedLanguage) boost += 0.10;
      if (targetCategory !== 'all' && c.categoryId === targetCategory) boost += 0.08;
      if (c.audience === audience) boost += 0.04;
      if (c.docType === 'educational_article') boost += 0.05;
      if (c.docType === 'official_advisory') boost += 0.04;
    }

    const hybridScore = baseRelevance + boost;

    return {
      chunkId: c.chunkId,
      documentId: c.documentId,
      title: c.title,
      docType: c.docType,
      categoryId: c.categoryId,
      sourceUrl: c.sourceUrl,
      sourceId: c.sourceId,
      language: c.language,
      pageNumber: c.pageNumber,
      publishedAt: c.publishedAt,
      chunkText: c.chunkText,
      vectorScore: Number(c.vecScore.toFixed(4)),
      keywordScore: Number(c.ftsScore.toFixed(4)),
      hybridScore: Number(hybridScore.toFixed(4)),
    };
  });

  scored.sort((a, b) => b.hybridScore - a.hybridScore);

  // Deduplicate by documentId while keeping top chunks
  const seenDocs = new Set();
  const topResults = [];
  for (const r of scored) {
    if (
      topResults.length > 0 &&
      (r.hybridScore < 0.30 || (r.keywordScore < 0.25 && r.vectorScore < 0.48))
    ) {
      continue;
    }
    if (seenDocs.has(r.documentId)) continue;
    seenDocs.add(r.documentId);
    topResults.push(r);
    if (topResults.length >= topK) break;
  }

  return {
    detectedLanguage,
    intentInfo,
    isSemantic: Boolean(queryEmb.isSemantic),
    results: topResults,
  };
}
