import { Router } from 'express';
import { getAchievements } from '../controllers/progress.controller.js';

const router = Router();
router.get('/', getAchievements);

export default router;
