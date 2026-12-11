import { Router } from 'express';
import { getQuizzes } from '../controllers/content.controller.js';

const router = Router();
router.get('/', getQuizzes);

export default router;
