import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3069;

// Fetch all jobs
app.get('/api/jobs', (req, res) => {
  try {
    const query = db.prepare("SELECT * FROM cron_jobs ORDER BY name ASC");
    const rows = query.all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch all logs
app.get('/api/logs', (req, res) => {
  try {
    const query = db.prepare("SELECT * FROM execution_logs ORDER BY id DESC LIMIT 50");
    const rows = query.all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle job status
app.post('/api/job/toggle', (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ error: 'Missing target job ID.' });
    }

    const checkQuery = db.prepare("SELECT status FROM cron_jobs WHERE id = ?");
    const row = checkQuery.get(id);
    if (!row) {
      return res.status(404).json({ error: 'Cron job not found.' });
    }

    const nextStatus = row.status === 'active' ? 'paused' : 'active';
    const updateQuery = db.prepare("UPDATE cron_jobs SET status = ? WHERE id = ?");
    updateQuery.run(nextStatus, id);

    res.json({ id, status: nextStatus });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Trigger immediate run
app.post('/api/job/trigger', (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ error: 'Missing job ID.' });
    }

    const jobQuery = db.prepare("SELECT * FROM cron_jobs WHERE id = ?");
    const job = jobQuery.get(id);
    if (!job) {
      return res.status(404).json({ error: 'Cron job not found.' });
    }

    const logCountQuery = db.prepare("SELECT COUNT(*) as count FROM execution_logs");
    const nextIdx = (logCountQuery.get().count) + 1;
    const logId = 'log_' + nextIdx;
    
    const now = new Date().toLocaleTimeString();
    
    // Simulate output
    const output = `Manual run triggered for command: "${job.command}". Process exit code 0. Finished in 14ms.`;

    const insertQuery = db.prepare(`
      INSERT INTO execution_logs (id, timestamp, jobId, exitCode, output)
      VALUES (?, ?, ?, ?, ?)
    `);

    insertQuery.run(logId, now, id, 0, output);

    res.json({ id: logId, timestamp: now, jobId: id, exitCode: 0, output });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reset database logs
app.post('/api/reset', (req, res) => {
  try {
    db.exec("DELETE FROM cron_jobs");
    db.exec("DELETE FROM execution_logs");
    
    // Seed standard base service
    const now = new Date().toLocaleTimeString();
    const insertJob = db.prepare(`
      INSERT INTO cron_jobs (id, name, schedule, command, status)
      VALUES ('job_1', 'Heartbeat check', '* * * * *', 'curl -I http://localhost:8080/health', 'active')
    `);
    insertJob.run();

    const insertLog = db.prepare(`
      INSERT INTO execution_logs (id, timestamp, jobId, exitCode, output)
      VALUES ('log_1', ?, 'job_1', 0, 'Ping successful: HTTP 200 OK')
    `);
    insertLog.run(now);

    res.json({ message: 'Database reset successful.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server listening on http://localhost:${PORT}`);
});
