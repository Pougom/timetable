export interface BackendStatus {
  available: boolean;
  latency: number | null;
  port: number | null;
}

interface ServiceStatus {
  available: boolean;
  latency: number | null;
  port: string | null;
  host: string | null;
  user: string | null;
}

export interface MailServiceStatus extends ServiceStatus {
  mailAddress: string | null;
}

export interface DatabaseServiceStatus extends ServiceStatus {
  name: string | null;
}
