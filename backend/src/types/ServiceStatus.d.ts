interface ServiceStatus {
  isRunning: boolean;
  latency: number;
  port?: string;
  host?: string;
  user?: string;
  lastChecked: Date;
  error?: string;
}

export interface MailServiceStatus extends ServiceStatus {
  mail?: string;
}

export interface DatabaseServiceStatus extends ServiceStatus {
  name?: string;
}
