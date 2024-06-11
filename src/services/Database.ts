import axios from "axios";

export interface DatabaseStatus {
  available: boolean;
  latency: number;
  address: string | null;
  port: string | null;
  host: string | null;
  user: string | null;
}

export async function queryMailServerStatus(): Promise<DatabaseStatus | null> {
  try {
    const response = await axios.get("/api/database");

    // handle success
    const data = response.data as DatabaseStatus;

    if (data.host && data.port && data.user) {
      return data;
    }
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return null;
}
