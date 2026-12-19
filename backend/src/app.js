import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { isDbConfigured } from './config/db.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

import articlesRoutes from './routes/articles.routes.js';
import lessonsRoutes from './routes/lessons.routes.js';
import quizzesRoutes from './routes/quizzes.routes.js';
import progressRoutes from './routes/progress.routes.js';
import achievementsRoutes from './routes/achievements.routes.js';
import aiRoutes from './routes/ai.routes.js';
import adminRoutes from './routes/admin.routes.js';
import knowledgeRoutes from './routes/knowledge.routes.js';
import adminKnowledgeRoutes from './routes/adminKnowledge.routes.js';

const app = express();
// The single-server deployment exposes only Caddy to the public.
if (process.env.BEHIND_CADDY === 'true') app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigin,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  })
);
app.use(express.json({ limit: '100kb' }));
app.use(generalLimiter);

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'digital-saathi-backend',
    database: isDbConfigured() ? 'postgres' : 'demo-fallback',
    aiMode: env.hasAnyLlmKey ? 'configured' : 'demo-fallback',
    geminiKeysConfigured: env.geminiApiKeys.length,
    openrouterConfigured: Boolean(env.openrouterApiKey),
    embeddingProvider: env.embeddingProvider,
    embeddingModel: env.embeddingModel,
    embeddingDimensions: env.embeddingDimensions,
  });
});

app.use('/api/articles', articlesRoutes);
app.use('/api/lessons', lessonsRoutes);
app.use('/api/quizzes', quizzesRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/achievements', achievementsRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/knowledge', knowledgeRoutes);
app.use('/api/admin/content', adminRoutes);
app.use('/api/admin', adminKnowledgeRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
