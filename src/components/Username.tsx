import axios from "axios";
import { useEffect, useState } from "react";

export async function getUsername() {
  // Hole den Wert aus dem sessionStorage und speichere ihn in einer Variablen
  const cachedUsername = sessionStorage.getItem("username");

  if (cachedUsername) {
    return cachedUsername;
  }

  try {
    const res = await axios.get("/api/user");
    const username = res.data?.username;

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

export default function Username() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    async function fetchUsername() {
      const name = await getUsername();
      setUsername(name);
    }

    fetchUsername();
  }, []);

  return <>{username}</>;
}
