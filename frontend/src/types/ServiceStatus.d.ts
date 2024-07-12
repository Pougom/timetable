export interface BackendStatus {
  isRunning: boolean;
  latency: number;
  lastChecked: number;
  error?: string;
}

interface ServiceStatus extends BackendStatus {
  port?: string;
  host?: string;
  user?: string;
}

export interface MailServiceStatus extends ServiceStatus {
  mail?: string;
}

export interface DatabaseServiceStatus extends ServiceStatus {
  name?: string;
}
