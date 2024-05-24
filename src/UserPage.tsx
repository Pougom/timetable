import { useEffect, useState } from "react";
import axios from "axios";

export default function UserPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/api/userinfo");
        setData(response.data);
      } catch (err) {
        console.error("Error fetching protected resource:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>User Info</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
