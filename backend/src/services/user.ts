import User from "../types/User.js";
import { app_db } from "./db.js";

export async function getUser(id: number): Promise<User | null> {
  try {
    const result = await app_db.query("SELECT * FROM users WHERE id = $1", [id]);

    let user = result.rows[0];
    delete user.password;

    return user;
  } catch (err) {
    return null;
  }
}

export async function isAdmin(id: number): Promise<boolean> {
  try {
    const user = await getUser(id);
    if (user?.isadmin) {
      return true;
    }
  } catch (err) {
    console.error("Error Querying User: ", err);
  }
  return false;
}
