import axios from "axios";
import TimeIndicator from "./TimeIndicator";
import Schedule from "./timetable/Schedule";
import { useEffect, useState } from "react";

export default function App() {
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
          console.log(error);
        });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="absolute right-1 bottom-1 text-white">{latency}</div>
      <div className="flex flex-col md:flex-row h-full">
        <div className="flex-grow">
          <Schedule />
        </div>
        <div className="mt-auto md:mt-0 md:flex-grow-0 md:flex-shrink">
          <TimeIndicator />
        </div>
      </div>
    </>
  );
}
