import { Router } from 'express';
import { postAiChat, postAiTranslate } from '../controllers/ai.controller.js';
import { aiLimiter } from '../middleware/rateLimiter.js';
import { requireFields } from '../middleware/validate.js';

import { playReply } from '../services/replySpeech.js';

const router = Router();
router.get('/speech/:id', aiLimiter, playReply);
router.post('/chat', aiLimiter, requireFields(['message']), postAiChat);
router.post('/translate', aiLimiter, requireFields(['items', 'targetLanguage']), postAiTranslate);

export default router;
