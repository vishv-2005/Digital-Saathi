import { Router } from 'express';
import {
  getApprovedDocuments,
  getDocumentDetails,
  getKnowledgeSources,
  searchKnowledge,
} from '../controllers/knowledge.controller.js';

const router = Router();

router.get('/search', searchKnowledge);
router.get('/documents', getApprovedDocuments);
router.get('/documents/:id', getDocumentDetails);
router.get('/sources', getKnowledgeSources);

export default router;
