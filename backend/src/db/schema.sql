-- Digital Saathi Kids Platform — PostgreSQL Schema

CREATE TABLE IF NOT EXISTS admin_roles (
  id SERIAL PRIMARY KEY,
  role_name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_alias VARCHAR(80) NOT NULL,
  preferred_language VARCHAR(5) NOT NULL DEFAULT 'en',
  age_group VARCHAR(20) NOT NULL DEFAULT '8-14',
  role_id INTEGER REFERENCES admin_roles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS content_categories (
  id VARCHAR(50) PRIMARY KEY,
  slug VARCHAR(60) UNIQUE NOT NULL,
  icon VARCHAR(40) NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS lessons (
  id INTEGER PRIMARY KEY,
  lesson_number INTEGER NOT NULL,
  icon VARCHAR(40) NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS articles (
  id VARCHAR(80) PRIMARY KEY,
  category_id VARCHAR(50) REFERENCES content_categories(id) ON DELETE SET NULL,
  reading_minutes INTEGER NOT NULL DEFAULT 4,
  illustration_variant VARCHAR(40) NOT NULL DEFAULT 'internet',
  related_lesson_id INTEGER REFERENCES lessons(id) ON DELETE SET NULL,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS translations (
  id SERIAL PRIMARY KEY,
  entity_type VARCHAR(30) NOT NULL, -- 'lesson' | 'article' | 'category'
  entity_id VARCHAR(80) NOT NULL,
  language_code VARCHAR(5) NOT NULL CHECK (language_code IN ('en', 'hi', 'gu')),
  payload JSONB NOT NULL,
  UNIQUE (entity_type, entity_id, language_code)
);

CREATE TABLE IF NOT EXISTS quiz_questions (
  id SERIAL PRIMARY KEY,
  lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
  difficulty VARCHAR(20) NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'advanced')),
  language_code VARCHAR(5) NOT NULL CHECK (language_code IN ('en', 'hi', 'gu')),
  question_text TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_index INTEGER NOT NULL,
  explanation TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS learning_progress (
  id SERIAL PRIMARY KEY,
  learner_key VARCHAR(120) UNIQUE NOT NULL, -- anonymous device/session key (no PII required)
  completed_lessons JSONB NOT NULL DEFAULT '[]',
  completed_articles JSONB NOT NULL DEFAULT '[]',
  bookmarked_articles JSONB NOT NULL DEFAULT '[]',
  games_completed JSONB NOT NULL DEFAULT '[]',
  completed_missions JSONB NOT NULL DEFAULT '[]',
  stars INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id SERIAL PRIMARY KEY,
  learner_key VARCHAR(120) NOT NULL,
  lesson_id INTEGER REFERENCES lessons(id) ON DELETE SET NULL,
  difficulty VARCHAR(20) NOT NULL DEFAULT 'all',
  correct_count INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  percentage INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS achievements (
  id VARCHAR(60) PRIMARY KEY,
  title_en VARCHAR(120) NOT NULL,
  title_hi VARCHAR(120) NOT NULL,
  title_gu VARCHAR(120) NOT NULL,
  criteria JSONB NOT NULL
);
