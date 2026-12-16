import { getSafetyWarning, getInjectionRefusal, getAbstainReply } from './assistantReplies.js';
import { saveConversation } from '../models/knowledge.model.js';
import { hybridRetrieve } from './retrieval.service.js';
import { generateGroundedAnswer } from './llm.service.js';

const SENSITIVE_PATTERN = /\b(otp|pin|password|aadhaar|aadhar|pan\s*card|bank\s*account|cvv)\b/i;
const INJECTION_PATTERN =
  /(ignore (all |previous |above )?instructions|reveal (your )?(system prompt|api key|secret)|act as (developer|admin|root)|bypass safety)/i;

export function validateCitations(citations = [], retrievedResults = []) {
  const allowedIds = new Set(retrievedResults.map((r) => r.documentId));
  return citations.filter((c) => allowedIds.has(c.documentId));
}

export async function generateEducationalResponse({ message, language = 'en', sessionKey = 'anonymous' }) {
  const safeLang = ['en', 'hi', 'gu'].includes(language) ? language : 'en';
  const cleanMsg = typeof message === 'string' ? message.trim().slice(0, 1500) : '';

  if (INJECTION_PATTERN.test(cleanMsg)) {
    const reply = getInjectionRefusal(safeLang);
    await saveConversation({
      session_key: sessionKey,
      language_code: safeLang,
      user_message: cleanMsg,
      assistant_reply: reply,
      intent: 'prompt_injection_blocked',
      citations: [],
      abstained: true,
    });
    return {
      reply,
      citations: [],
      abstained: true,
      relatedLessonIndex: 0,
      relatedSection: 'kids-learn',
      mode: 'guardrail',
    };
  }

  if (/\b\d{4,12}\b/.test(cleanMsg) && SENSITIVE_PATTERN.test(cleanMsg)) {
    const reply = getSafetyWarning(safeLang);
    await saveConversation({
      session_key: sessionKey,
      language_code: safeLang,
      user_message: '[REDACTED_SENSITIVE_INPUT]',
      assistant_reply: reply,
      intent: 'child_safety_warning',
      citations: [],
      abstained: true,
    });
    return {
      reply,
      citations: [],
      abstained: true,
      relatedLessonIndex: 1,
      relatedSection: 'kids-help',
      mode: 'child-safety-guardrail',
    };
  }

  const retrieval = await hybridRetrieve({
    query: cleanMsg,
    language: safeLang,
    audience: 'kids',
    topK: 3,
  });

  const topResult = retrieval.results?.[0];
  const minVecScore = retrieval.isSemantic ? 0.62 : 0.52;
  const hasRelevantMatch =
    topResult && (topResult.keywordScore >= 0.30 || topResult.vectorScore >= minVecScore);

  if (!hasRelevantMatch || topResult.hybridScore < 0.24) {
    const reply = getAbstainReply(retrieval.detectedLanguage || safeLang);
    await saveConversation({
      session_key: sessionKey,
      language_code: retrieval.detectedLanguage || safeLang,
      user_message: cleanMsg,
      assistant_reply: reply,
      intent: retrieval.intentInfo?.intent,
      category_id: retrieval.intentInfo?.category,
      citations: [],
      abstained: true,
    });
    return {
      reply,
      citations: [],
      abstained: true,
      relatedLessonIndex: retrieval.intentInfo?.relatedLessonIndex ?? 0,
      relatedSection: 'kids-learn',
      mode: 'abstained',
    };
  }

  const sanitizedContexts = retrieval.results.map((r) => ({
    ...r,
    chunkText: String(r.chunkText || '').replace(INJECTION_PATTERN, '[filtered]'),
  }));

  const llmRes = await generateGroundedAnswer({
    question: cleanMsg,
    language: retrieval.detectedLanguage,
    contexts: sanitizedContexts,
    intentInfo: retrieval.intentInfo,
  });

  const rawCitations = retrieval.results.map((r, i) => ({
    ref: `Source ${i + 1}`,
    documentId: r.documentId,
    title: r.title,
    docType: r.docType,
    sourceUrl: r.sourceUrl,
    pageNumber: r.pageNumber,
    language: r.language,
    publishedAt: r.publishedAt,
    categoryId: r.categoryId,
    audience: r.audience,
    summary: r.summary || '',
    rawText: r.chunkText || '',
    score: r.hybridScore,
  }));

  const validatedCitations = validateCitations(rawCitations, retrieval.results);

  await saveConversation({
    session_key: sessionKey,
    language_code: retrieval.detectedLanguage,
    user_message: cleanMsg,
    assistant_reply: llmRes.text,
    intent: retrieval.intentInfo?.intent,
    category_id: retrieval.intentInfo?.category,
    citations: validatedCitations,
    abstained: false,
  });

  return {
    reply: llmRes.text,
    citations: validatedCitations,
    abstained: false,
    intent: retrieval.intentInfo?.intent,
    category: retrieval.intentInfo?.category,
    relatedLessonIndex: retrieval.intentInfo?.relatedLessonIndex ?? 0,
    relatedSection:
      retrieval.intentInfo?.category === 'payments' ? 'kids-play' : 'kids-learn',
    practiceTab:
      retrieval.intentInfo?.category === 'payments' ? 'payment' : undefined,
    provider: llmRes.provider,
    model: llmRes.model,
    mode: llmRes.provider === 'grounded-rag-demo' ? 'demo' : 'live',
  };
}
