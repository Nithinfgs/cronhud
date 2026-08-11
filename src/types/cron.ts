export interface CronJob {
  id: string;
  name: string;
  schedule: string;
  command: string;
  status: 'active' | 'paused';
}

export interface ExecutionLog {
  id: string;
  timestamp: string;
  jobId: string;
  exitCode: number;
  output: string;
}

export interface TimeFrame {
  hour: string;
  targetQueue: string;
}
