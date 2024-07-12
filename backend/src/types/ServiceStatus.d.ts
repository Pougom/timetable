interface ServiceStatus extends BackendStatus {
  latency: number;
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
