import React, { useState } from 'react';
import { ExecutionLog } from '../../types/cron';
import { Terminal, Search } from 'lucide-react';

interface Props {
  logs: ExecutionLog[];
}

export const AuditLogs: React.FC<Props> = ({ logs }) => {
  const [query, setQuery] = useState('');

  const filteredLogs = logs.filter((l) =>
    l.output.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, borderTop: '1px solid var(--border-color)', paddingTop: 20 }}>
      
      {/* Title & filter search inputs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Terminal size={14} color="var(--accent-blue)" /> Execution Audit logs console
        </h4>
        
        <div style={{ position: 'relative', width: 180 }}>
          <Search size={12} color="var(--text-dim)" style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Filter exit outputs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: '100%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 4, padding: '4px 6px 4px 24px', color: '#fff', fontSize: 11, outline: 'none' }}
          />
        </div>
      </div>

      {/* Terminal logs list */}
      <div style={{ background: '#0F172A', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: 12, height: 160, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {filteredLogs.map((log) => (
          <div key={log.id} style={{ fontSize: 10, fontFamily: 'var(--font-mono)' }}>
            <span style={{ color: 'var(--text-dim)', marginRight: 6 }}>[{log.timestamp}]</span>
            <span style={{ color: log.exitCode === 0 ? 'var(--accent-emerald)' : 'var(--accent-rose)', fontWeight: 700, marginRight: 6 }}>
              {log.exitCode === 0 ? 'SUCCESS' : 'FAILED'}:
            </span>
            <span style={{ color: '#fff' }}>{log.output}</span>
          </div>
        ))}
        {filteredLogs.length === 0 && (
          <span style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
            No task output logs found. Waiting for cron scheduler runs...
          </span>
        )}
      </div>

    </div>
  );
};
