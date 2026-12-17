import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

function collectGeminiKeys() {
  const candidates = [
    process.env.GEMINI_API_KEY_1,
    process.env.AI_API_KEY_1,
    process.env.AI_API_KEY,
    process.env.GEMINI_API_KEY_2,
    process.env.AI_API_KEY_2,
    process.env.GEMINI_API_KEY_3,
    process.env.AI_API_KEY_3,
    ...(process.env.GEMINI_API_KEYS ? process.env.GEMINI_API_KEYS.split(',') : []),
  ];
  const seen = new Set();
  const keys = [];
  for (const raw of candidates) {
    const key = String(raw || '').trim();
    if (!key) continue;
    // Skip non-Gemini provider keys if passed in AI_API_KEY
    if (key.startsWith('sk-or-') || key.startsWith('sk-') || key.startsWith('gsk_')) continue;
    if (seen.has(key)) continue;
    seen.add(key);
    keys.push(key);
  }
  return keys;
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL || '',

  // Provider-independent LLM config (strictly backend-only)
  get llmProvider() {
    return process.env.LLM_PROVIDER || 'auto'; // 'gemini' | 'openrouter' | 'openai' | 'groq' | 'demo' | 'auto'
  },
  get llmBaseUrl() {
    return process.env.LLM_BASE_URL || '';
  },
  get aiApiKey() {
    return process.env.AI_API_KEY || '';
  },
  get geminiApiKeys() {
    return collectGeminiKeys();
  },
  get aiModel() {
    return process.env.AI_MODEL || 'gemini-3.5-flash-lite';
  },
  get openrouterApiKey() {
    const explicit = String(process.env.OPENROUTER_API_KEY || '').trim();
    if (explicit) return explicit;
    const primary = String(process.env.AI_API_KEY || '').trim();
    return primary.startsWith('sk-or-') ? primary : '';
  },
  get openrouterModel() {
    return process.env.OPENROUTER_MODEL || 'openrouter/free';
  },
  get openrouterBaseUrl() {
    return process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1/chat/completions';
  },
  get hasAnyLlmKey() {
    return (
      this.geminiApiKeys.length > 0 ||
      Boolean(this.openrouterApiKey) ||
      Boolean(String(this.aiApiKey || '').trim())
    );
  },

  // Provider-independent Embedding config
  get embeddingProvider() {
    return process.env.EMBEDDING_PROVIDER || 'local'; // 'gemini' | 'openai' | 'local'
  },
  get embeddingApiKey() {
    return process.env.EMBEDDING_API_KEY || process.env.AI_API_KEY || '';
  },
  get embeddingModel() {
    return process.env.EMBEDDING_MODEL || 'gemini-embedding-001';
  },
  get embeddingDimensions() {
    return Number(process.env.EMBEDDING_DIMENSIONS) || 384;
  },

  // RBAC Keys
  adminApiKey: process.env.ADMIN_API_KEY || '',
  reviewerApiKey: process.env.REVIEWER_API_KEY || '',

  // Ingestion & Freshness
  maxDocumentAgeDays: Number(process.env.MAX_DOCUMENT_AGE_DAYS) || 730,

  // Hybrid retrieval ranking weights (SQL pgvector + PostgreSQL FTS)
  retrievalVectorWeight: Number(process.env.RETRIEVAL_VECTOR_WEIGHT ?? 0.55),
  retrievalFtsWeight: Number(process.env.RETRIEVAL_FTS_WEIGHT ?? 0.45),
};
