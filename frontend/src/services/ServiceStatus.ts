import axios from "axios";
import { BackendStatus, DatabaseServiceStatus, MailServiceStatus } from "../types/ServiceStatus";

export async function fetchBackendStatus(): Promise<BackendStatus> {
  try {
    const timestamp = Date.now();
    await axios.get("/api/ping");

    return {
      latency: Date.now() - timestamp,
      isRunning: true,
      lastChecked: new Date(),
    };
  } catch (error) {
    console.debug("Error Querying Backend status: ", error);

    const status = { latency: -1, isRunning: false, lastChecked: new Date() };
    if (error instanceof Error) {
      return { ...status, error: error.message };
    } else {
      return { ...status, error: "Unknown Error" };
    }
  }
}

export async function fetchMailServerStatus(): Promise<MailServiceStatus> {
  try {
    const response = await axios.get("/api/status/mailserver");

    // handle success
    const data = response.data as MailServiceStatus;

    return data;
  } catch (error) {
    console.debug("Error Querying Mailserver status: ", error);
  }
  return { latency: -1, isRunning: false, lastChecked: new Date() };
}

async function fetchDBStatus(apiPath: string): Promise<DatabaseServiceStatus> {
  try {
    const response = await axios.get(apiPath);

    // handle success
    const data = response.data as DatabaseServiceStatus;

    return data;
  } catch (error) {
    console.debug("Error Querying DB status: ", error);
  }
  return { latency: -1, isRunning: false, lastChecked: new Date() };
}

export async function fetchAppDBStatus(): Promise<DatabaseServiceStatus> {
  return await fetchDBStatus("/api/status/database/app");
}

export async function fetchSplanDBStatus(): Promise<DatabaseServiceStatus> {
  return await fetchDBStatus("/api/status/database/splan");
}
