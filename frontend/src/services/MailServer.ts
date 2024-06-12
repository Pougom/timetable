import axios from "axios";
import { MailServiceStatus } from "../types/ServiceStatus";

export async function queryMailServerStatus(): Promise<MailServiceStatus | null> {
  try {
    const response = await axios.get("/api/mailserver");

    // handle success
    const data = response.data as MailServiceStatus;

    if (data.host && data.port && data.user) {
      return data;
    }
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return null;
}
