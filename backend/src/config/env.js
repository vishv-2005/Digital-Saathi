import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL || '',

  // Provider-independent LLM config (strictly backend-only)
  get llmProvider() {
    return process.env.LLM_PROVIDER || 'auto'; // 'gemini' | 'openai' | 'demo' | 'auto'
  },
  aiApiKey: process.env.AI_API_KEY || '',
  aiModel: process.env.AI_MODEL || 'gemini-2.5-flash',

  // Provider-independent Embedding config
  get embeddingProvider() {
    return process.env.EMBEDDING_PROVIDER || 'local'; // 'gemini' | 'openai' | 'local'
  },
  embeddingApiKey: process.env.EMBEDDING_API_KEY || process.env.AI_API_KEY || '',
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
