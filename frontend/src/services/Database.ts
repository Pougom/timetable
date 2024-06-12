import axios from "axios";
import { DatabaseServiceStatus } from "../types/ServiceStatus";

export async function queryAppDBStatus(): Promise<DatabaseServiceStatus | null> {
  try {
    const response = await axios.get("/api/database/app");

    // handle success
    const data = response.data as DatabaseServiceStatus;

    if (data.host && data.port && data.user) {
      return data;
    }
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return null;
}

export async function querySplanDBStatus(): Promise<DatabaseServiceStatus | null> {
  try {
    const response = await axios.get("/api/database/splan");

    // handle success
    const data = response.data as DatabaseServiceStatus;

    if (data.host && data.port && data.user) {
      return data;
    }
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return null;
}
