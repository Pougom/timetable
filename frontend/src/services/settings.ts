import axios from "axios";
import Setting from "../types/Setting";

export async function fetchSettings(): Promise<Setting[]> {
  const response = await axios.get("/api/settings");
  return response.data;
}

export async function fetchSettingByKey(key: string): Promise<Setting> {
  const response = await axios.get(`/api/settings/${key}`);
  return response.data;
}

export async function updateSettingByKey(
  key: string,
  value: string,
  type?: string,
  description?: string,
): Promise<Setting> {
  const response = await axios.patch(`/api/settings/${key}`, { value, type, description });
  return response.data.data;
}
