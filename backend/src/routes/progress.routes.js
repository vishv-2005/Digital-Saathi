import { Router } from 'express';
import { getProgress, saveProgress } from '../controllers/progress.controller.js';

const router = Router();
router.get('/:learnerKey', getProgress);
router.put('/:learnerKey', saveProgress);

export default router;
