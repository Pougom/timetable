import { useEffect, useState } from "react";

import { getUsername } from "../../services/user";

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
