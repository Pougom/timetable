import { useEffect, useState } from "react";
import axios from "axios";

export default function UserPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/api/userinfo");
        setData(response.data);
      } catch (err) {
        console.error("Error fetching protected resource:", err);
        setError("Failed to fetch protected resource.");
      }
    };

    fetchData();
  }, []);

  if (error) {
    return <div>{error}</div>;
  }

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Protected Resource</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
