import { Router } from 'express';
import { getLessons } from '../controllers/content.controller.js';

const router = Router();
router.get('/', getLessons);

export default router;
