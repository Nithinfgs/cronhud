import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, 'cronhud.db');

const db = new DatabaseSync(dbPath);

console.log('Connected to local SQLite database at server/cronhud.db');

// Setup schema
db.exec(`
  CREATE TABLE IF NOT EXISTS cron_jobs (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    schedule TEXT NOT NULL,
    command TEXT NOT NULL,
    status TEXT NOT NULL
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS execution_logs (
    id TEXT PRIMARY KEY,
    timestamp TEXT NOT NULL,
    jobId TEXT NOT NULL,
    exitCode INTEGER NOT NULL,
    output TEXT NOT NULL
  )
`);

// Seed if empty
const countQuery = db.prepare("SELECT COUNT(*) as count FROM cron_jobs");
const countResult = countQuery.get();

if (countResult && countResult.count === 0) {
  const insertJob = db.prepare(`
    INSERT INTO cron_jobs (id, name, schedule, command, status)
    VALUES (?, ?, ?, ?, ?)
  `);

  insertJob.run('job_1', 'Database Backup', '0 2 * * *', 'tar -czf /backup/db.tar.gz /var/lib/mysql', 'active');
  insertJob.run('job_2', 'Temp Cleanup', '*/15 * * * *', 'rm -rf /tmp/*', 'active');
  insertJob.run('job_3', 'SSL Renewal Certs', '0 0 1 * *', 'certbot renew --quiet', 'paused');

  const insertLog = db.prepare(`
    INSERT INTO execution_logs (id, timestamp, jobId, exitCode, output)
    VALUES (?, ?, ?, ?, ?)
  `);

  const now = new Date().toLocaleTimeString();
  insertLog.run('log_1', now, 'job_1', 0, 'Database backup successfully archived. Size: 412MB.');
  insertLog.run('log_2', now, 'job_2', 0, 'Removed 14 temporary worker files.');
  console.log('Seeded database with initial cron jobs parameters.');
}

export default db;
