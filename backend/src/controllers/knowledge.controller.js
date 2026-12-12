import {
  getDocumentById,
  getIngestionStats,
  listCategories,
  listDocuments,
  listSources,
  upsertArticleTranslation,
  upsertCategory,
} from '../models/knowledge.model.js';
import {
  approveAndIndexDocument,
  reindexDocumentById,
  rejectDocument,
  runSourceIngestion,
} from '../services/ingestion.service.js';
import { hybridRetrieve } from '../services/retrieval.service.js';

export async function searchKnowledge(req, res, next) {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) {
      return res.status(400).json({ error: 'Query parameter "q" is required.' });
    }
    const result = await hybridRetrieve({
      query: q,
      language: req.query.lang || 'en',
      category: req.query.category || 'all',
      topK: Math.min(10, Number(req.query.limit) || 5),
    });
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

export async function getApprovedDocuments(req, res, next) {
  try {
    const docs = await listDocuments({
      status: 'approved',
      docType: req.query.docType,
      category: req.query.category,
      language: req.query.lang,
      limit: Math.min(100, Number(req.query.limit) || 50),
    });
    return res.json({ count: docs.length, documents: docs });
  } catch (err) {
    return next(err);
  }
}

export async function getKnowledgeSources(_req, res, next) {
  try {
    const sources = await listSources();
    return res.json({ sources });
  } catch (err) {
    return next(err);
  }
}

export async function getDocumentDetails(req, res, next) {
  try {
    const doc = await getDocumentById(req.params.id);
    if (!doc || doc.verification_status !== 'approved') {
      return res.status(404).json({ error: 'Document not found or not publicly available.' });
    }
    return res.json({ document: doc });
  } catch (err) {
    return next(err);
  }
}

export async function adminListDocuments(req, res, next) {
  try {
    const docs = await listDocuments({
      status: req.query.status || 'all',
      docType: req.query.docType || 'all',
      category: req.query.category || 'all',
      language: req.query.lang || 'all',
      limit: Math.min(200, Number(req.query.limit) || 100),
    });
    return res.json({ count: docs.length, documents: docs });
  } catch (err) {
    return next(err);
  }
}

export async function adminApproveDocument(req, res, next) {
  try {
    const result = await approveAndIndexDocument(req.params.id, {
      reviewerId: req.reviewerId,
      reviewerRole: req.userRole,
      notes: req.body?.notes || 'Approved for Kids RAG index',
    });
    if (!result) return res.status(404).json({ error: 'Document not found.' });
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

export async function adminRejectDocument(req, res, next) {
  try {
    const doc = await rejectDocument(req.params.id, {
      reviewerId: req.reviewerId,
      reviewerRole: req.userRole,
      notes: req.body?.notes || 'Rejected during review',
    });
    if (!doc) return res.status(404).json({ error: 'Document not found.' });
    return res.json({ document: doc });
  } catch (err) {
    return next(err);
  }
}

export async function adminReindexDocument(req, res, next) {
  try {
    const resIndex = await reindexDocumentById(req.params.id);
    if (!resIndex) return res.status(404).json({ error: 'Document not found.' });
    return res.json(resIndex);
  } catch (err) {
    if (err.message.includes('not approved')) {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
}

export async function adminGetIngestionStatus(_req, res, next) {
  try {
    const stats = await getIngestionStats();
    return res.json(stats);
  } catch (err) {
    return next(err);
  }
}

export async function adminRunIngestion(req, res, next) {
  try {
    const source = req.body?.source || 'all';
    const summary = await runSourceIngestion(source);
    return res.json({ source, summary });
  } catch (err) {
    return next(err);
  }
}

export async function adminListCategories(_req, res, next) {
  try {
    const categories = await listCategories();
    return res.json({ categories });
  } catch (err) {
    return next(err);
  }
}

export async function adminUpsertCategory(req, res, next) {
  try {
    const saved = await upsertCategory(req.body);
    return res.json({ category: saved });
  } catch (err) {
    return next(err);
  }
}

export async function adminUpsertTranslation(req, res, next) {
  try {
    const doc = await getDocumentById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Document not found.' });
    const saved = await upsertArticleTranslation({
      documentId: req.params.id,
      languageCode: req.body.languageCode,
      title: req.body.title,
      summary: req.body.summary,
      body: req.body.body,
    });
    return res.json({ translation: saved });
  } catch (err) {
    return next(err);
  }
}
