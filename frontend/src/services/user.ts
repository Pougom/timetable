import axios from "axios";
import User from "../types/User";

export async function getUser(): Promise<User | null> {
  try {
    const res = await axios.get("/api/auth");
    const user = res.data;
    return user;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      console.error("Error querying User: ", err.response?.data.message || err.message);
    } else {
      console.error("Error querying User: ", err);
    }
    return null;
  }
}

export async function getUsername() {
  // Hole den Wert aus dem sessionStorage und speichere ihn in einer Variablen
  const cachedUsername = sessionStorage.getItem("username");

  if (cachedUsername) {
    return cachedUsername;
  }

  try {
    const user = await getUser();
    if (!user) {
      return "";
    }

    const username = user?.username;

    if (username) {
      sessionStorage.setItem("username", username);
      return username;
    }

    // Optional: Behandle den Fall, dass der Username nicht im Response vorhanden ist
    console.warn("Username not found in the response");
    return "";
  } catch (err) {
    // Logge den Fehler zur Fehlerbehebung
    console.error("Error getting username:", err);
    return "";
  }
}
