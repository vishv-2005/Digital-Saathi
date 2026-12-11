import {
  computeContentHash,
  findDocumentByHashOrUrl,
  getDocumentById,
  insertDocument,
  recordIngestionLog,
  replaceDocumentChunksAndEmbeddings,
  updateDocumentReview,
  updateSourceStatus,
  upsertArticleTranslation,
} from '../models/knowledge.model.js';
import { chunkDocumentText, classifyDocument } from './parsers.service.js';
import { generateEmbedding } from './embedding.service.js';
import {
  fetchCertInAdvisoriesAdapter,
  fetchGdeltNewsAdapter,
  fetchI4cAdvisoriesAdapter,
  fetchPibRssAdapter,
  loadDigitalSaathiArticlesAdapter,
} from './adapters.service.js';

export async function indexDocument(doc) {
  if (doc.verification_status !== 'approved') {
    throw new Error('Only approved documents can be indexed into RAG retrieval.');
  }

  const chunks = chunkDocumentText(doc.raw_text, {
    pageNumber: 1,
  });

  const rows = [];
  for (const ch of chunks) {
    const emb = await generateEmbedding(`${doc.title}. ${ch.chunk_text}`, {
      taskType: 'RETRIEVAL_DOCUMENT',
    });
    rows.push({
      ...ch,
      language_code: doc.original_language || 'en',
      embedding_model: emb.model,
      embedding: emb.embedding,
      metadata: {
        doc_type: doc.doc_type,
        category_id: doc.category_id,
        source_url: doc.source_url,
      },
    });
  }

  const count = await replaceDocumentChunksAndEmbeddings(doc.id, rows);
  return { documentId: doc.id, chunksIndexed: count };
}

export async function ingestNormalizedItem(item) {
  if (!item?.title || !item?.raw_text || !item?.source_url) {
    return { status: 'skipped', reason: 'missing_required_fields' };
  }

  const contentHash = computeContentHash(`${item.title}::${item.raw_text}`);
  const existing = await findDocumentByHashOrUrl(contentHash, item.source_url);
  if (existing) {
    return { status: 'duplicate', documentId: existing.id };
  }

  const classification = classifyDocument({
    sourceType: item.source_type,
    title: item.title,
    text: item.raw_text,
  });

  const verificationStatus = item.autoApprove ? 'approved' : 'pending';
  const doc = await insertDocument({
    external_id: item.external_id,
    source_id: item.source_id,
    category_id: item.category_id || classification.category_id,
    doc_type: classification.doc_type,
    title: item.title,
    summary: item.summary || item.raw_text.slice(0, 180),
    raw_text: item.raw_text,
    source_url: item.source_url,
    original_language: item.original_language || 'en',
    audience: item.audience || 'kids',
    published_at: item.published_at ?? null,
    expires_at: item.expires_at || null,
    page_count: item.page_count || 1,
    content_hash: contentHash,
    verification_status: verificationStatus,
    approved_by: item.autoApprove ? 'system-curriculum-seed' : null,
    approved_at: item.autoApprove ? new Date().toISOString() : null,
    metadata: {
      ...(item.metadata || {}),
      source_name: item.source_name || item.source_id,
      retrieved_at: item.retrieved_at || new Date().toISOString(),
    },
  });

  if (['en', 'hi', 'gu'].includes(doc.original_language)) {
    await upsertArticleTranslation({
      documentId: doc.id,
      languageCode: doc.original_language,
      title: doc.title,
      summary: doc.summary,
      body: doc.raw_text,
    });
  }

  if (doc.verification_status === 'approved') {
    await indexDocument(doc);
  }

  return { status: 'ingested', verificationStatus, documentId: doc.id };
}

export async function runSourceIngestion(sourceName = 'all') {
  const summary = { inserted: 0, duplicates: 0, errors: [] };

  const runAdapter = async (sourceId, fn) => {
    try {
      const items = await fn();
      for (const item of items) {
        const res = await ingestNormalizedItem(item);
        if (res.status === 'ingested') summary.inserted++;
        else if (res.status === 'duplicate') summary.duplicates++;
      }
      await updateSourceStatus(sourceId, { lastError: null });
      await recordIngestionLog({ sourceId, status: 'ok', count: items.length });
    } catch (err) {
      await updateSourceStatus(sourceId, { lastError: err.message });
      await recordIngestionLog({ sourceId, status: 'error', error: err.message });
      summary.errors.push({ sourceId, error: err.message });
    }
  };

  if (sourceName === 'all' || sourceName === 'src-digital-saathi-articles') {
    await runAdapter('src-digital-saathi-articles', loadDigitalSaathiArticlesAdapter);
  }
  if (sourceName === 'all' || sourceName === 'src-i4c-advisories') {
    await runAdapter('src-i4c-advisories', fetchI4cAdvisoriesAdapter);
  }
  if (sourceName === 'all' || sourceName === 'src-certin-advisories') {
    await runAdapter('src-certin-advisories', fetchCertInAdvisoriesAdapter);
  }
  if (sourceName === 'pib' || sourceName === 'src-pib-rss') {
    await runAdapter('src-pib-rss', fetchPibRssAdapter);
  }
  if (sourceName === 'gdelt' || sourceName === 'src-gdelt-news') {
    await runAdapter('src-gdelt-news', fetchGdeltNewsAdapter);
  }

  return summary;
}

export async function approveAndIndexDocument(documentId, { reviewerId, reviewerRole, notes }) {
  const updated = await updateDocumentReview(documentId, {
    status: 'approved',
    reviewerId,
    reviewerRole,
    notes,
  });
  if (!updated) return null;
  const indexRes = await indexDocument(updated);
  return { document: updated, ...indexRes };
}

export async function rejectDocument(documentId, { reviewerId, reviewerRole, notes }) {
  const updated = await updateDocumentReview(documentId, {
    status: 'rejected',
    reviewerId,
    reviewerRole,
    notes,
  });
  return updated;
}

export async function reindexDocumentById(documentId) {
  const doc = await getDocumentById(documentId);
  if (!doc) return null;
  if (doc.verification_status !== 'approved') {
    throw new Error('Cannot reindex a document that is not approved.');
  }
  return indexDocument(doc);
}
