import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { isDbConfigured, query } from '../config/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function runMigrations() {
  if (!isDbConfigured()) {
    console.log('DATABASE_URL not set; skipping PostgreSQL migrations (in-memory store active).');
    return { executed: false, reason: 'no_database_url' };
  }

  const migrationsDir = path.join(__dirname, 'migrations');
  const files = fs.readdirSync(migrationsDir).filter((f) => f.endsWith('.sql')).sort();

  for (const file of files) {
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
    await query(sql);
  }

  return { executed: true, files };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runMigrations()
    .then((res) => {
      console.log('Migration result:', res);
      process.exit(0);
    })
    .catch((err) => {
      console.error('Migration failed:', err);
      process.exit(1);
    });
}
