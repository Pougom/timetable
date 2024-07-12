interface ServiceStatus extends BackendStatus {
  isRunning: boolean;
  latency: number;
  port?: string;
  host?: string;
  user?: string;
  lastChecked: number;
  error?: string;
}

export interface MailServiceStatus extends ServiceStatus {
  mail?: string;
}

export interface DatabaseServiceStatus extends ServiceStatus {
  name?: string;
}
