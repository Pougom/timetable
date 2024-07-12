import axios from "axios";
import { DatabaseServiceStatus } from "../types/ServiceStatus";

export async function queryAppDBStatus(): Promise<DatabaseServiceStatus | null> {
  try {
    const response = await axios.get("/api/status/database/app");

    // handle success
    const data = response.data as DatabaseServiceStatus;

    return data;
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return null;
}

export async function querySplanDBStatus(): Promise<DatabaseServiceStatus | null> {
  try {
    const response = await axios.get("/api/status/database/splan");

    // handle success
    const data = response.data as DatabaseServiceStatus;

    return data;
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return null;
}
