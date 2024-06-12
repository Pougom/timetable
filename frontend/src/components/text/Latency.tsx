import axios from "axios";
import { useEffect, useState } from "react";

export function BackendLatency() {
  const [latency, setLatency] = useState(-1);

  useEffect(() => {
    const interval = setInterval(() => {
      const timestamp = new Date().valueOf();
      axios
        .get("/api/ping")
        .then(() => {
          // handle success
          setLatency(new Date().valueOf() - timestamp);
        })
        .catch(function (error) {
          // handle error
          setLatency(-1);
          console.debug(error);
        });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return <>{latency}</>;
}
