import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CronParser } from './components/Dashboard/CronParser';
import { TriggerCalendar } from './components/Dashboard/TriggerCalendar';
import { AuditLogs } from './components/Dashboard/AuditLogs';
import { CronJob, ExecutionLog } from './types/cron';
import { Terminal, Shield, RefreshCw } from 'lucide-react';

export default function App() {
  const [jobs, setJobs] = useState<CronJob[]>([]);
  const [logs, setLogs] = useState<ExecutionLog[]>([]);
  const [dbConnection, setDbConnection] = useState(true);

  const fetchJobsAndLogs = async () => {
    try {
      const resJobs = await fetch('/api/jobs');
      if (!resJobs.ok) throw new Error('Failed to fetch cron jobs.');
      const dataJobs = await resJobs.json();
      setJobs(dataJobs);

      const resLogs = await fetch('/api/logs');
      if (!resLogs.ok) throw new Error('Failed to fetch logs.');
      const dataLogs = await resLogs.json();
      setLogs(dataLogs);

      setDbConnection(true);
    } catch (err) {
      console.error(err);
      setDbConnection(false);
    }
  };

  useEffect(() => {
    fetchJobsAndLogs();
  }, []);

  const handleToggle = async (id: string) => {
    try {
      const res = await fetch('/api/job/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        await fetchJobsAndLogs();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTrigger = async (id: string) => {
    try {
      const res = await fetch('/api/job/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        await fetchJobsAndLogs();
        alert('Task run triggered successfully. Logs appended to database!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleReset = async () => {
    try {
      const res = await fetch('/api/reset', { method: 'POST' });
      if (res.ok) {
        await fetchJobsAndLogs();
        alert('Database crontabs and logs reset successfully.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="app-shell">
      <Header dbConnection={dbConnection} onRefresh={fetchJobsAndLogs} />

      <div className="main-workspace">
        
        {/* Left Side: Daily visual timelines */}
        <main className="timeline-pane">
          <TriggerCalendar jobs={jobs} />
        </main>

        {/* Right Side: Visual configurations and outputs terminal */}
        <aside className="tasks-pane">
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 4 }}>
              Crontab Config Editor
            </h3>
            <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              Manage system automation parameters and logs
            </p>
          </div>

          <CronParser
            jobs={jobs}
            onToggle={handleToggle}
            onTrigger={handleTrigger}
          />

          <AuditLogs logs={logs} />

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 16, marginTop: 10 }}>
            <button className="btn-secondary" onClick={handleReset} style={{ width: '100%', justifyContent: 'center' }}>
              Reset Scheduler State
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
}
