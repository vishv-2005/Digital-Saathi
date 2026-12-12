import { Router } from 'express';
import { createAdminArticle } from '../controllers/content.controller.js';
import { requireAdmin } from '../middleware/adminAuth.js';
import { requireFields } from '../middleware/validate.js';

const router = Router();
router.post('/articles', requireAdmin, requireFields(['id', 'categoryId']), createAdminArticle);

export default router;
