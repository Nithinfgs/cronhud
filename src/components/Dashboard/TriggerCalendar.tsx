import React from 'react';
import { CronJob } from '../../types/cron';
import { Calendar, Clock, ListFilter } from 'lucide-react';

interface Props {
  jobs: CronJob[];
}

export const TriggerCalendar: React.FC<Props> = ({ jobs }) => {
  // Simulating daily intervals blocks hourly distribution
  const hours = Array.from({ length: 12 }, (_, i) => `${(i * 2).toString().padStart(2, '0')}:00`);

  return (
    <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Calendar size={14} color="var(--accent-blue)" /> Scheduled Daily Timeline Queue
        </h4>
        <span style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Clock size={10} /> Timezone: UTC
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {hours.map((hr, idx) => {
          // Mocking task allocations based on modulus index
          const mappedJobs = jobs.filter((_, jobIdx) => (jobIdx + idx) % 5 === 0);

          return (
            <div key={hr} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: 8 }}>
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', fontWeight: 600 }}>
                {hr}
              </span>
              
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {mappedJobs.map((j) => (
                  <span
                    key={j.id}
                    style={{
                      background: j.status === 'active' ? 'rgba(37, 99, 235, 0.08)' : 'var(--bg-tertiary)',
                      border: '1px solid',
                      borderColor: j.status === 'active' ? 'rgba(37, 99, 235, 0.3)' : 'var(--border-color)',
                      borderRadius: 4,
                      padding: '2px 8px',
                      fontSize: 10,
                      fontWeight: 600,
                      color: j.status === 'active' ? 'var(--accent-blue)' : 'var(--text-dim)',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    {j.name}
                  </span>
                ))}
                {mappedJobs.length === 0 && (
                  <span style={{ fontSize: 10, color: 'var(--text-dim)', fontStyle: 'italic' }}>
                    Idle (No tasks queued)
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
