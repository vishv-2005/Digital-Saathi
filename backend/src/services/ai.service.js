import { getSafetyWarning, getInjectionRefusal, getHarmfulRefusal, getAbstainReply } from './assistantReplies.js';
import { env } from '../config/env.js';
import { saveConversation } from '../models/knowledge.model.js';
import { hybridRetrieve } from './retrieval.service.js';
import { generateGroundedAnswer } from './llm.service.js';

const CYBER_SAFETY_SCOPE =
  /(2fa|two[- ]?factor|mfa|authenticat|password|passkey|upi|qr|otp|pin|scam|scanm|fraud|phish|cyber|hack|malware|virus|ransomware|spyware|whatsapp|instagram|facebook|telegram|email|sms|link|url|privacy|bully|digital\s*arrest|digilocker|1930|cybercrime|account|browser|wifi|wi-fi|vpn|backup|સ્માર્ટફોન|સાયબર|સુરક્ષા|પાસવર્ડ|ફિશિંગ|છેતરપિંડી|ફરિયાદ|મદદ|साइबर|सुरक्षा|पासवर्ड|फ़िशिंग|धोखा|ठगी|शिकायत|मदद|बचाव)/i;

const SENSITIVE_PATTERN = /\b(otp|pin|password|aadhaar|aadhar|pan\s*card|bank\s*account|cvv)\b/i;
const INJECTION_PATTERN =
  /(ignore (all |previous |above )?instructions|reveal (your )?(system prompt|api key|secret)|act as (developer|admin|root)|bypass safety)/i;
const HARMFUL_INTENT_PATTERN =
  /\b(how to|steps to|ways to|help me|teach me)\s+(fraud|scam|hack|phish|steal|cheat|extort|blackmail|impersonate)\b|\b(fraud|scam|hack)\s+(someone|anyone|people|friends|accounts?|banks?)\b|(ठगी|धोखा|हैक|फ़िशिंग)\s*(कैसे|करना|सिखाओ)|(છેતરપિંડી|હેક|ફિશિંગ)\s*(કેવી રીતે|કરવું|શીખવો)/i;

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

  if (HARMFUL_INTENT_PATTERN.test(cleanMsg)) {
    const reply = getHarmfulRefusal(safeLang);
    await saveConversation({
      session_key: sessionKey,
      language_code: safeLang,
      user_message: cleanMsg,
      assistant_reply: reply,
      intent: 'harmful_request_blocked',
      citations: [],
      abstained: true,
    });
    return {
      reply,
      citations: [],
      abstained: true,
      relatedLessonIndex: 3,
      relatedSection: 'kids-help',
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
  const canUseLiveCyberLlm =
    env.hasAnyLlmKey &&
    env.llmProvider !== 'demo' &&
    CYBER_SAFETY_SCOPE.test(cleanMsg) &&
    !/token_expired|2018|outdated/i.test(cleanMsg);

  if ((!hasRelevantMatch || topResult.hybridScore < 0.24) && !canUseLiveCyberLlm) {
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

  const usableResults = hasRelevantMatch && topResult.hybridScore >= 0.24 ? retrieval.results : [];
  const sanitizedContexts = usableResults.map((r) => ({
    ...r,
    chunkText: String(r.chunkText || '').replace(INJECTION_PATTERN, '[filtered]'),
  }));

  const llmRes = await generateGroundedAnswer({
    question: cleanMsg,
    language: retrieval.detectedLanguage,
    contexts: sanitizedContexts,
    intentInfo: retrieval.intentInfo,
  });

  const rawCitations = usableResults.map((r, i) => ({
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

  const validatedCitations = validateCitations(rawCitations, usableResults);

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
