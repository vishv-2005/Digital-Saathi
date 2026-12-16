import app from './src/app.js';
import { env } from './src/config/env.js';
import { isDbConfigured, verifyDbConnection } from './src/config/db.js';
import { runMigrations } from './src/db/migrate.js';
import { runSourceIngestion } from './src/services/ingestion.service.js';

async function bootstrap() {
  if (isDbConfigured()) {
    const status = await verifyDbConnection();
    if (!status.pgvector) {
      throw new Error('PostgreSQL connected, but pgvector extension ("vector") is not installed.');
    }
    console.log(`PostgreSQL + pgvector (${status.pgvectorVersion}) connected.`);
    await runMigrations();
  } else {
    console.warn('DATABASE_URL not set: running in local development in-memory store mode.');
  }

  try {
    const ingestSummary = await runSourceIngestion('all');
    console.log('Initial RAG knowledge seed:', ingestSummary);
  } catch (err) {
    console.error('Initial ingestion warning:', err.message);
  }

  app.listen(env.port, () => {
    console.log(`Digital Shaathi backend listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error('Fatal startup error:', err.message);
  process.exit(1);
});
