import axios from "axios";
import { MailServiceStatus } from "../types/ServiceStatus";

export async function queryMailServerStatus(): Promise<MailServiceStatus | null> {
  try {
    const response = await axios.get("/api/status/mailserver");

    // handle success
    const data = response.data as MailServiceStatus;

    return data;
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return null;
}