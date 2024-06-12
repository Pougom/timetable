import axios from "axios";
import ServiceStatus from "../types/ServiceStatus";

export async function queryMailServerStatus(): Promise<ServiceStatus | null> {
  try {
    const response = await axios.get("/api/mailserver");

    // handle success
    const data = response.data as ServiceStatus;

    if (data.host && data.port && data.user) {
      return data;
    }
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return null;
}
