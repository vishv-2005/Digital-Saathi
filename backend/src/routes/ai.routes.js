import { Router } from 'express';
import { postAiChat } from '../controllers/ai.controller.js';
import { aiLimiter } from '../middleware/rateLimiter.js';
import { requireFields } from '../middleware/validate.js';

const router = Router();
router.post('/chat', aiLimiter, requireFields(['message']), postAiChat);

export default router;
