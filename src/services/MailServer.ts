import axios from "axios";

export interface MailServerStatus {
  available: boolean;
  latency: number;
  address: string | null;
  port: string | null;
  host: string | null;
  user: string | null;
}

export async function queryMailServerStatus(): Promise<MailServerStatus | null> {
  try {
    const response = await axios.get("/api/mailserver");

    // handle success
    const data = response.data as MailServerStatus;

    if (data.host && data.port && data.user) {
      return data;
    }
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return null;
}
