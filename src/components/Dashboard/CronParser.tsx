import React from 'react';
import { CronJob } from '../../types/cron';
import { Play, Pause, AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  jobs: CronJob[];
  onToggle: (id: string) => void;
  onTrigger: (id: string) => void;
}

export const CronParser: React.FC<Props> = ({ jobs, onToggle, onTrigger }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {jobs.map((job) => {
        const isActive = job.status === 'active';
        return (
          <div key={job.id} className="task-card">
            <div>
              <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-main)', display: 'block' }}>
                {job.name}
              </span>
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--accent-blue)', display: 'block', marginTop: 2 }}>
                {job.schedule}
              </span>
              <code style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', display: 'block', marginTop: 4 }}>
                {job.command}
              </code>
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="btn-secondary"
                onClick={() => onToggle(job.id)}
                style={{ padding: 6 }}
                title={isActive ? 'Pause Job' : 'Resume Job'}
              >
                {isActive ? <Pause size={12} /> : <Play size={12} />}
              </button>
              
              <button
                className="btn-primary"
                onClick={() => onTrigger(job.id)}
                style={{ padding: '6px 10px', fontSize: 11 }}
              >
                Run Now
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
