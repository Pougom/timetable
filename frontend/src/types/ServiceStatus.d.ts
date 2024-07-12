export interface BackendStatus {
  latency: number;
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
