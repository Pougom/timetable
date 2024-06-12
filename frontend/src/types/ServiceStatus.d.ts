export default interface ServiceStatus {
  available: boolean;
  latency: number | null;
  address: string | null;
  port: string | null;
  host: string | null;
  user: string | null;
}
