import { Router } from 'express';
import {
  adminApproveDocument,
  adminGetIngestionStatus,
  adminListCategories,
  adminListDocuments,
  adminReindexDocument,
  adminRejectDocument,
  adminRunIngestion,
  adminUpsertCategory,
  adminUpsertTranslation,
} from '../controllers/knowledge.controller.js';
import { requireAdmin, requireReviewerOrAdmin } from '../middleware/adminAuth.js';
import { requireFields } from '../middleware/validate.js';

const router = Router();

router.get('/documents', requireReviewerOrAdmin, adminListDocuments);
router.post('/documents/:id/approve', requireReviewerOrAdmin, adminApproveDocument);
router.post('/documents/:id/reject', requireReviewerOrAdmin, adminRejectDocument);
router.post('/documents/:id/reindex', requireAdmin, adminReindexDocument);
router.post(
  '/documents/:id/translations',
  requireReviewerOrAdmin,
  requireFields(['languageCode', 'title', 'body']),
  adminUpsertTranslation
);

router.get('/ingestion/status', requireReviewerOrAdmin, adminGetIngestionStatus);
router.post('/ingestion/run', requireAdmin, adminRunIngestion);

router.get('/categories', requireReviewerOrAdmin, adminListCategories);
router.post(
  '/categories',
  requireAdmin,
  requireFields(['id', 'name_en', 'name_hi', 'name_gu']),
  adminUpsertCategory
);

export default router;
