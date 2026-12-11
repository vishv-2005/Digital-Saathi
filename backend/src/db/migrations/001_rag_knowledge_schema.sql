-- Digital Saathi Multilingual RAG Knowledge System Migration
-- Requires PostgreSQL 15+ and pgvector extension

CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Knowledge Sources (GDELT, PIB RSS, I4C, CERT-In, Digital Saathi Articles)
CREATE TABLE IF NOT EXISTS knowledge_sources (
  id VARCHAR(60) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  source_type VARCHAR(40) NOT NULL CHECK (source_type IN ('official_advisory', 'news_report', 'educational_article')),
  adapter_type VARCHAR(40) NOT NULL CHECK (adapter_type IN ('gdelt', 'rss', 'advisory_feed', 'internal_articles')),
  base_url TEXT NOT NULL,
  trust_tier VARCHAR(20) NOT NULL DEFAULT 'verified' CHECK (trust_tier IN ('official', 'verified', 'review_required')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_synced_at TIMESTAMPTZ,
  last_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Categories
CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(60) PRIMARY KEY,
  slug VARCHAR(60) UNIQUE NOT NULL,
  name_en VARCHAR(120) NOT NULL,
  name_hi VARCHAR(120) NOT NULL,
  name_gu VARCHAR(120) NOT NULL,
  audience VARCHAR(30) NOT NULL DEFAULT 'kids',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Documents (with verification status, approval history, source URL, dates, language, content hash for deduplication)
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id VARCHAR(180),
  source_id VARCHAR(60) REFERENCES knowledge_sources(id) ON DELETE SET NULL,
  category_id VARCHAR(60) REFERENCES categories(id) ON DELETE SET NULL,
  doc_type VARCHAR(40) NOT NULL CHECK (doc_type IN ('official_advisory', 'news_report', 'educational_article')),
  title TEXT NOT NULL,
  summary TEXT,
  raw_text TEXT NOT NULL,
  source_url TEXT NOT NULL,
  original_language VARCHAR(10) NOT NULL DEFAULT 'en' CHECK (original_language IN ('en', 'hi', 'gu', 'other')),
  audience VARCHAR(30) NOT NULL DEFAULT 'kids',
  published_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  page_count INTEGER,
  content_hash VARCHAR(64) UNIQUE NOT NULL,
  verification_status VARCHAR(30) NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'approved', 'rejected', 'outdated')),
  approved_by VARCHAR(100),
  approved_at TIMESTAMPTZ,
  rejection_reason TEXT,
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_documents_status ON documents(verification_status);
CREATE INDEX IF NOT EXISTS idx_documents_doc_type ON documents(doc_type);
CREATE INDEX IF NOT EXISTS idx_documents_published_at ON documents(published_at DESC);

-- 4. Document Chunks (with page numbers and full-text search tsvector)
CREATE TABLE IF NOT EXISTS document_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  chunk_index INTEGER NOT NULL,
  page_number INTEGER DEFAULT 1,
  language_code VARCHAR(10) NOT NULL DEFAULT 'en',
  chunk_text TEXT NOT NULL,
  token_estimate INTEGER NOT NULL DEFAULT 0,
  search_vector TSVECTOR GENERATED ALWAYS AS (to_tsvector('simple', chunk_text)) STORED,
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (document_id, chunk_index)
);

CREATE INDEX IF NOT EXISTS idx_chunks_document_id ON document_chunks(document_id);
CREATE INDEX IF NOT EXISTS idx_chunks_fts ON document_chunks USING GIN(search_vector);

-- 5. Document Embeddings (pgvector; dimension matches default EMBEDDING_DIMENSIONS=384)
CREATE TABLE IF NOT EXISTS document_embeddings (
  chunk_id UUID PRIMARY KEY REFERENCES document_chunks(id) ON DELETE CASCADE,
  embedding_model VARCHAR(80) NOT NULL,
  dimensions INTEGER NOT NULL DEFAULT 384,
  embedding VECTOR(384) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_embeddings_cosine
  ON document_embeddings USING ivfflat (embedding vector_cosine_ops) WITH (lists = 50);

-- 6. Article Translations
CREATE TABLE IF NOT EXISTS article_translations (
  id SERIAL PRIMARY KEY,
  document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  language_code VARCHAR(10) NOT NULL CHECK (language_code IN ('en', 'hi', 'gu')),
  title TEXT NOT NULL,
  summary TEXT,
  body TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (document_id, language_code)
);

-- 7. Admin Reviews (audit trail for human approval workflow)
CREATE TABLE IF NOT EXISTS admin_reviews (
  id SERIAL PRIMARY KEY,
  document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  reviewer_id VARCHAR(100) NOT NULL,
  reviewer_role VARCHAR(30) NOT NULL,
  action VARCHAR(30) NOT NULL CHECK (action IN ('approved', 'rejected', 'reindexed', 'flagged_outdated')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Conversations (privacy-preserving: no PII stored)
CREATE TABLE IF NOT EXISTS conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key VARCHAR(120) NOT NULL,
  language_code VARCHAR(10) NOT NULL DEFAULT 'en',
  user_message TEXT NOT NULL,
  assistant_reply TEXT NOT NULL,
  intent VARCHAR(60),
  category_id VARCHAR(60),
  citations JSONB NOT NULL DEFAULT '[]',
  abstained BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Chat Feedback
CREATE TABLE IF NOT EXISTS chat_feedback (
  id SERIAL PRIMARY KEY,
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  rating VARCHAR(20) NOT NULL CHECK (rating IN ('helpful', 'not_helpful', 'unsafe_flag')),
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed default knowledge sources and categories so initial ingestion never fails FK constraints
INSERT INTO knowledge_sources (id, name, source_type, adapter_type, base_url, trust_tier)
VALUES
  ('src-digital-saathi-articles', 'Digital Saathi Educational Articles', 'educational_article', 'internal_articles', 'https://digitalsaathi.local/articles', 'verified'),
  ('src-pib-rss', 'Press Information Bureau (PIB) RSS', 'news_report', 'rss', 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3', 'official'),
  ('src-gdelt-news', 'GDELT Cyber Safety News API', 'news_report', 'gdelt', 'https://api.gdeltproject.org/api/v2/doc/doc', 'review_required'),
  ('src-i4c-advisories', 'I4C (Indian Cyber Crime Coordination Centre) Advisories', 'official_advisory', 'advisory_feed', 'https://cybercrime.gov.in/', 'official'),
  ('src-certin-advisories', 'CERT-In Security Advisories', 'official_advisory', 'advisory_feed', 'https://www.cert-in.org.in/', 'official')
ON CONFLICT (id) DO NOTHING;

INSERT INTO categories (id, slug, name_en, name_hi, name_gu, audience)
VALUES
  ('smartphone', 'smartphone', 'Smartphone Basics', 'स्मार्टफोन की मूल बातें', 'સ્માર્ટફોનની મૂળભૂત વાતો', 'kids'),
  ('internet', 'internet', 'Internet Fundamentals', 'इंटरनेट के मूल सिद्धांत', 'ઇન્ટરનેટના મૂળ સિદ્ધાંતો', 'kids'),
  ('communication', 'communication', 'Digital Communication', 'डिजिटल संवाद', 'ડિજિટલ સંવાદ', 'kids'),
  ('safety', 'safety', 'Cyber Safety', 'साइबर सुरक्षा', 'સાયબર સુરક્ષા', 'kids'),
  ('social', 'social', 'Social Media Awareness', 'सोशल मीडिया जागरूकता', 'સોશિયલ મીડિયા જાગૃતિ', 'kids'),
  ('gaming', 'gaming', 'Online Gaming Safety', 'ऑनलाइन गेमिंग सुरक्षा', 'ઓનલાઇન ગેમિંગ સુરક્ષા', 'kids'),
  ('payments', 'payments', 'Digital Payment Awareness', 'डिजिटल भुगतान जागरूकता', 'ડિજિટલ ચુકવણી જાગૃતિ', 'kids'),
  ('ai', 'ai', 'AI Awareness', 'AI जागरूकता', 'AI જાગૃતિ', 'kids')
ON CONFLICT (id) DO NOTHING;
