import crypto from 'crypto';
import { isDbConfigured, query } from '../config/db.js';
import { env } from '../config/env.js';

const memoryStore = {
  sources: [
    {
      id: 'src-digital-saathi-articles',
      name: 'Digital Shaathi Educational Articles',
      source_type: 'educational_article',
      adapter_type: 'internal_articles',
      base_url: 'https://digitalsaathi.local/articles',
      trust_tier: 'verified',
      is_active: true,
      last_synced_at: null,
      last_error: null,
    },
    {
      id: 'src-pib-rss',
      name: 'Press Information Bureau (PIB) RSS',
      source_type: 'news_report',
      adapter_type: 'rss',
      base_url: 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3',
      trust_tier: 'official',
      is_active: true,
      last_synced_at: null,
      last_error: null,
    },
    {
      id: 'src-gdelt-news',
      name: 'GDELT Cyber Safety News API',
      source_type: 'news_report',
      adapter_type: 'gdelt',
      base_url: 'https://api.gdeltproject.org/api/v2/doc/doc',
      trust_tier: 'review_required',
      is_active: true,
      last_synced_at: null,
      last_error: null,
    },
    {
      id: 'src-i4c-advisories',
      name: 'I4C (Indian Cyber Crime Coordination Centre) Advisories',
      source_type: 'official_advisory',
      adapter_type: 'advisory_feed',
      base_url: 'https://cybercrime.gov.in/',
      trust_tier: 'official',
      is_active: true,
      last_synced_at: null,
      last_error: null,
    },
    {
      id: 'src-certin-advisories',
      name: 'CERT-In Security Advisories',
      source_type: 'official_advisory',
      adapter_type: 'advisory_feed',
      base_url: 'https://www.cert-in.org.in/',
      trust_tier: 'official',
      is_active: true,
      last_synced_at: null,
      last_error: null,
    },
  ],
  categories: [
    { id: 'smartphone', slug: 'smartphone', name_en: 'Smartphone Basics', name_hi: 'स्मार्टफोन की मूल बातें', name_gu: 'સ્માર્ટફોનની મૂળભૂત વાતો', audience: 'kids' },
    { id: 'internet', slug: 'internet', name_en: 'Internet Fundamentals', name_hi: 'इंटरनेट के मूल सिद्धांत', name_gu: 'ઇન્ટરનેટના મૂળ સિદ્ધાંતો', audience: 'kids' },
    { id: 'communication', slug: 'communication', name_en: 'Digital Communication', name_hi: 'डिजिटल संवाद', name_gu: 'ડિજિટલ સંવાદ', audience: 'kids' },
    { id: 'safety', slug: 'safety', name_en: 'Cyber Safety', name_hi: 'साइबर सुरक्षा', name_gu: 'સાયબર સુરક્ષા', audience: 'kids' },
    { id: 'social', slug: 'social', name_en: 'Social Media Awareness', name_hi: 'सोशल मीडिया जागरूकता', name_gu: 'સોશિયલ મીડિયા જાગૃતિ', audience: 'kids' },
    { id: 'gaming', slug: 'gaming', name_en: 'Online Gaming Safety', name_hi: 'ऑनलाइन गेमिंग सुरक्षा', name_gu: 'ઓનલાઇન ગેમિંગ સુરક્ષા', audience: 'kids' },
    { id: 'payments', slug: 'payments', name_en: 'Digital Payment Awareness', name_hi: 'डिजिटल भुगतान जागरूकता', name_gu: 'ડિજિટલ ચુકવણી જાગૃતિ', audience: 'kids' },
    { id: 'ai', slug: 'ai', name_en: 'AI Awareness', name_hi: 'AI जागरूकता', name_gu: 'AI જાગૃતિ', audience: 'kids' },
  ],
  documents: [],
  chunks: [],
  embeddings: [],
  translations: [],
  reviews: [],
  conversations: [],
  feedback: [],
  ingestionLogs: [],
};

export function computeContentHash(text) {
  return crypto.createHash('sha256').update(String(text || '').trim().toLowerCase()).digest('hex');
}

export async function listSources() {
  if (!isDbConfigured()) return memoryStore.sources;
  const res = await query('SELECT * FROM knowledge_sources ORDER BY name ASC');
  return res.rows;
}

export async function updateSourceStatus(sourceId, { lastError = null } = {}) {
  const now = new Date().toISOString();
  if (!isDbConfigured()) {
    const src = memoryStore.sources.find((s) => s.id === sourceId);
    if (src) {
      src.last_synced_at = now;
      src.last_error = lastError;
    }
    return src;
  }
  const res = await query(
    'UPDATE knowledge_sources SET last_synced_at = NOW(), last_error = $2 WHERE id = $1 RETURNING *',
    [sourceId, lastError]
  );
  return res.rows[0] || null;
}

export async function listCategories() {
  if (!isDbConfigured()) return memoryStore.categories;
  const res = await query('SELECT * FROM categories ORDER BY id ASC');
  return res.rows;
}

export async function upsertCategory(cat) {
  if (!isDbConfigured()) {
    const idx = memoryStore.categories.findIndex((c) => c.id === cat.id);
    if (idx >= 0) memoryStore.categories[idx] = { ...memoryStore.categories[idx], ...cat };
    else memoryStore.categories.push(cat);
    return cat;
  }
  const res = await query(
    `INSERT INTO categories (id, slug, name_en, name_hi, name_gu, audience)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (id) DO UPDATE SET name_en = $3, name_hi = $4, name_gu = $5, audience = $6
     RETURNING *`,
    [cat.id, cat.slug || cat.id, cat.name_en, cat.name_hi, cat.name_gu, cat.audience || 'kids']
  );
  return res.rows[0];
}

export async function findDocumentByHashOrUrl(contentHash, sourceUrl) {
  if (!isDbConfigured()) {
    return (
      memoryStore.documents.find(
        (d) => d.content_hash === contentHash || (sourceUrl && d.source_url === sourceUrl)
      ) || null
    );
  }
  const res = await query(
    'SELECT * FROM documents WHERE content_hash = $1 OR source_url = $2 LIMIT 1',
    [contentHash, sourceUrl]
  );
  return res.rows[0] || null;
}

export async function insertDocument(doc) {
  const id = doc.id || crypto.randomUUID();
  const now = new Date().toISOString();
  const record = {
    id,
    external_id: doc.external_id || null,
    source_id: doc.source_id,
    category_id: doc.category_id || 'safety',
    doc_type: doc.doc_type,
    title: doc.title,
    summary: doc.summary || '',
    raw_text: doc.raw_text,
    source_url: doc.source_url,
    original_language: doc.original_language || 'en',
    audience: doc.audience || 'kids',
    published_at: doc.published_at || now,
    expires_at: doc.expires_at || null,
    page_count: doc.page_count || 1,
    content_hash: doc.content_hash,
    verification_status: doc.verification_status || 'pending',
    approved_by: doc.approved_by || null,
    approved_at: doc.approved_at || null,
    rejection_reason: doc.rejection_reason || null,
    metadata: doc.metadata || {},
    created_at: now,
    updated_at: now,
  };

  if (!isDbConfigured()) {
    memoryStore.documents.push(record);
    return record;
  }

  const res = await query(
    `INSERT INTO documents (
      id, external_id, source_id, category_id, doc_type, title, summary, raw_text,
      source_url, original_language, audience, published_at, expires_at, page_count,
      content_hash, verification_status, approved_by, approved_at, metadata
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
    RETURNING *`,
    [
      record.id, record.external_id, record.source_id, record.category_id, record.doc_type,
      record.title, record.summary, record.raw_text, record.source_url, record.original_language,
      record.audience, record.published_at, record.expires_at, record.page_count,
      record.content_hash, record.verification_status, record.approved_by, record.approved_at,
      JSON.stringify(record.metadata),
    ]
  );
  return res.rows[0];
}

export async function getDocumentById(id) {
  if (!isDbConfigured()) {
    return memoryStore.documents.find((d) => d.id === id) || null;
  }
  const res = await query('SELECT * FROM documents WHERE id = $1', [id]);
  return res.rows[0] || null;
}

export async function listDocuments({ status, docType, category, language, limit = 50 } = {}) {
  if (!isDbConfigured()) {
    return memoryStore.documents
      .filter((d) => {
        if (status && status !== 'all' && d.verification_status !== status) return false;
        if (docType && docType !== 'all' && d.doc_type !== docType) return false;
        if (category && category !== 'all' && d.category_id !== category) return false;
        if (language && language !== 'all' && d.original_language !== language) return false;
        return true;
      })
      .slice(0, limit);
  }
  const params = [];
  const clauses = [];
  if (status && status !== 'all') {
    params.push(status);
    clauses.push(`verification_status = $${params.length}`);
  }
  if (docType && docType !== 'all') {
    params.push(docType);
    clauses.push(`doc_type = $${params.length}`);
  }
  if (category && category !== 'all') {
    params.push(category);
    clauses.push(`category_id = $${params.length}`);
  }
  if (language && language !== 'all') {
    params.push(language);
    clauses.push(`original_language = $${params.length}`);
  }
  params.push(Number(limit) || 50);
  const whereSql = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const res = await query(
    `SELECT * FROM documents ${whereSql} ORDER BY created_at DESC LIMIT $${params.length}`,
    params
  );
  return res.rows;
}

export async function updateDocumentReview(id, { status, reviewerId, reviewerRole, notes = '' }) {
  const now = new Date().toISOString();
  if (!isDbConfigured()) {
    const doc = memoryStore.documents.find((d) => d.id === id);
    if (!doc) return null;
    doc.verification_status = status;
    doc.updated_at = now;
    if (status === 'approved') {
      doc.approved_by = reviewerId;
      doc.approved_at = now;
      doc.rejection_reason = null;
    } else if (status === 'rejected') {
      doc.rejection_reason = notes || 'Rejected by reviewer';
    }
    memoryStore.reviews.unshift({
      id: memoryStore.reviews.length + 1,
      document_id: id,
      reviewer_id: reviewerId,
      reviewer_role: reviewerRole,
      action: status,
      notes,
      created_at: now,
    });
    return doc;
  }

  const res = await query(
    `UPDATE documents
     SET verification_status = $2::varchar,
         approved_by = CASE WHEN $2::text = 'approved' THEN $3::varchar ELSE approved_by END,
         approved_at = CASE WHEN $2::text = 'approved' THEN NOW() ELSE approved_at END,
         rejection_reason = CASE WHEN $2::text = 'rejected' THEN $4::text ELSE NULL END,
         updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [id, status, reviewerId, notes]
  );
  if (!res.rows[0]) return null;
  await query(
    `INSERT INTO admin_reviews (document_id, reviewer_id, reviewer_role, action, notes)
     VALUES ($1, $2, $3, $4, $5)`,
    [id, reviewerId, reviewerRole, status, notes]
  );
  return res.rows[0];
}

export async function replaceDocumentChunksAndEmbeddings(documentId, chunkRows) {
  for (const row of chunkRows) {
    if (!Array.isArray(row.embedding) || row.embedding.length !== env.embeddingDimensions) {
      throw new Error(
        `Embedding dimension mismatch: expected ${env.embeddingDimensions}, got ${row.embedding?.length ?? 0}`
      );
    }
  }

  if (!isDbConfigured()) {
    memoryStore.chunks = memoryStore.chunks.filter((c) => c.document_id !== documentId);
    memoryStore.embeddings = memoryStore.embeddings.filter((e) => e.document_id !== documentId);
    for (const row of chunkRows) {
      const chunkId = row.id || crypto.randomUUID();
      memoryStore.chunks.push({
        id: chunkId,
        document_id: documentId,
        chunk_index: row.chunk_index,
        page_number: row.page_number || 1,
        language_code: row.language_code || 'en',
        chunk_text: row.chunk_text,
        token_estimate: row.token_estimate || 0,
        metadata: row.metadata || {},
      });
      memoryStore.embeddings.push({
        chunk_id: chunkId,
        document_id: documentId,
        embedding_model: row.embedding_model || env.embeddingModel,
        dimensions: row.embedding.length,
        embedding: row.embedding,
      });
    }
    return chunkRows.length;
  }

  await query('DELETE FROM document_chunks WHERE document_id = $1', [documentId]);
  for (const row of chunkRows) {
    const chunkId = row.id || crypto.randomUUID();
    await query(
      `INSERT INTO document_chunks (id, document_id, chunk_index, page_number, language_code, chunk_text, token_estimate, metadata)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        chunkId,
        documentId,
        row.chunk_index,
        row.page_number || 1,
        row.language_code || 'en',
        row.chunk_text,
        row.token_estimate || 0,
        JSON.stringify(row.metadata || {}),
      ]
    );
    const vecLiteral = `[${row.embedding.join(',')}]`;
    await query(
      `INSERT INTO document_embeddings (chunk_id, embedding_model, dimensions, embedding)
       VALUES ($1, $2, $3, $4::vector)`,
      [chunkId, row.embedding_model || env.embeddingModel, row.embedding.length, vecLiteral]
    );
  }
  return chunkRows.length;
}

export async function getApprovedChunksWithDocuments() {
  if (!isDbConfigured()) {
    const docMap = new Map(memoryStore.documents.map((d) => [d.id, d]));
    const embMap = new Map(memoryStore.embeddings.map((e) => [e.chunk_id, e]));
    return memoryStore.chunks
      .map((chunk) => {
        const doc = docMap.get(chunk.document_id);
        const emb = embMap.get(chunk.id);
        if (!doc || doc.verification_status !== 'approved' || !emb) return null;
        return {
          ...chunk,
          embedding: emb.embedding,
          document: doc,
        };
      })
      .filter(Boolean);
  }

  const res = await query(
    `SELECT c.*, d.title, d.doc_type, d.source_url, d.source_id, d.category_id,
            d.published_at, d.expires_at, d.original_language, d.audience, d.verification_status,
            e.embedding::text AS embedding_text
     FROM document_chunks c
     JOIN documents d ON d.id = c.document_id
     JOIN document_embeddings e ON e.chunk_id = c.id
     WHERE d.verification_status = 'approved'`
  );
  return res.rows.map((r) => ({
    id: r.id,
    document_id: r.document_id,
    chunk_index: r.chunk_index,
    page_number: r.page_number,
    language_code: r.language_code,
    chunk_text: r.chunk_text,
    embedding: r.embedding_text
      ? r.embedding_text.replace(/[\[\]]/g, '').split(',').map(Number)
      : [],
    document: {
      id: r.document_id,
      title: r.title,
      doc_type: r.doc_type,
      source_url: r.source_url,
      source_id: r.source_id,
      category_id: r.category_id,
      published_at: r.published_at,
      expires_at: r.expires_at,
      original_language: r.original_language,
      audience: r.audience,
      verification_status: r.verification_status,
    },
  }));
}

export async function hybridSearchApprovedChunks({
  queryText,
  queryEmbedding,
  maxAgeDays = env.maxDocumentAgeDays,
  vectorWeight = env.retrievalVectorWeight,
  ftsWeight = env.retrievalFtsWeight,
  limit = 20,
}) {
  if (!Array.isArray(queryEmbedding) || queryEmbedding.length !== env.embeddingDimensions) {
    throw new Error(
      `Query embedding dimension mismatch: expected ${env.embeddingDimensions}, got ${queryEmbedding?.length ?? 0}`
    );
  }
  const vecLiteral = `[${queryEmbedding.join(',')}]`;
  const res = await query(
    `WITH scored AS (
       SELECT
         c.id AS chunk_id,
         c.document_id,
         c.chunk_index,
         c.page_number,
         c.language_code,
         c.chunk_text,
         d.title,
         d.doc_type,
         d.source_url,
         d.source_id,
         d.category_id,
         d.published_at,
         d.expires_at,
         d.original_language,
         d.audience,
         GREATEST(0, 1 - (e.embedding <=> $1::vector)) AS vector_score,
         LEAST(1.0, COALESCE(ts_rank(c.search_vector, websearch_to_tsquery('simple', $2)), 0)) AS fts_score
       FROM document_chunks c
       JOIN documents d ON d.id = c.document_id
       JOIN document_embeddings e ON e.chunk_id = c.id
       WHERE d.verification_status = 'approved'
         AND (d.expires_at IS NULL OR d.expires_at > NOW())
         AND (d.published_at IS NULL OR d.published_at >= NOW() - ($3::int || ' days')::interval)
     )
     SELECT *, (vector_score * $4 + fts_score * $5) AS base_score
     FROM scored
     ORDER BY base_score DESC
     LIMIT $6`,
    [vecLiteral, queryText, maxAgeDays, vectorWeight, ftsWeight, limit]
  );
  return res.rows;
}

export async function upsertArticleTranslation({ documentId, languageCode, title, summary, body }) {
  if (!isDbConfigured()) {
    const idx = memoryStore.translations.findIndex(
      (t) => t.document_id === documentId && t.language_code === languageCode
    );
    const entry = {
      document_id: documentId,
      language_code: languageCode,
      title,
      summary: summary || '',
      body,
      updated_at: new Date().toISOString(),
    };
    if (idx >= 0) memoryStore.translations[idx] = entry;
    else memoryStore.translations.push(entry);
    return entry;
  }
  const res = await query(
    `INSERT INTO article_translations (document_id, language_code, title, summary, body, updated_at)
     VALUES ($1, $2, $3, $4, $5, NOW())
     ON CONFLICT (document_id, language_code) DO UPDATE
     SET title = $3, summary = $4, body = $5, updated_at = NOW()
     RETURNING *`,
    [documentId, languageCode, title, summary || '', body]
  );
  return res.rows[0];
}

export async function saveConversation(entry) {
  const id = crypto.randomUUID();
  const record = { id, ...entry, created_at: new Date().toISOString() };
  if (!isDbConfigured()) {
    memoryStore.conversations.unshift(record);
    memoryStore.conversations = memoryStore.conversations.slice(0, 100);
    return record;
  }
  const res = await query(
    `INSERT INTO conversations (id, session_key, language_code, user_message, assistant_reply, intent, category_id, citations, abstained)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
    [
      id,
      entry.session_key || 'anonymous',
      entry.language_code || 'en',
      entry.user_message,
      entry.assistant_reply,
      entry.intent || null,
      entry.category_id || null,
      JSON.stringify(entry.citations || []),
      Boolean(entry.abstained),
    ]
  );
  return res.rows[0];
}

export async function recordIngestionLog(logEntry) {
  memoryStore.ingestionLogs.unshift({
    ...logEntry,
    timestamp: new Date().toISOString(),
  });
  memoryStore.ingestionLogs = memoryStore.ingestionLogs.slice(0, 50);
}

export async function getIngestionStats() {
  const docs = await listDocuments({ limit: 500 });
  const counts = {
    total: docs.length,
    approved: docs.filter((d) => d.verification_status === 'approved').length,
    pending: docs.filter((d) => d.verification_status === 'pending').length,
    rejected: docs.filter((d) => d.verification_status === 'rejected').length,
    outdated: docs.filter((d) => d.verification_status === 'outdated').length,
  };
  let recentReviews = memoryStore.reviews.slice(0, 15);
  if (isDbConfigured()) {
    const revRes = await query(
      'SELECT * FROM admin_reviews ORDER BY created_at DESC LIMIT 15'
    );
    recentReviews = revRes.rows;
  }
  return {
    storageMode: isDbConfigured() ? 'postgres+pgvector' : 'in-memory-store',
    counts,
    sources: await listSources(),
    recentLogs: memoryStore.ingestionLogs.slice(0, 15),
    recentReviews,
  };
}

export function __resetMemoryStoreForTests() {
  memoryStore.documents = [];
  memoryStore.chunks = [];
  memoryStore.embeddings = [];
  memoryStore.translations = [];
  memoryStore.reviews = [];
  memoryStore.conversations = [];
  memoryStore.feedback = [];
  memoryStore.ingestionLogs = [];
}
