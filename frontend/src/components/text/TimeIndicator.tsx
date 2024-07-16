import { Dispatch, SetStateAction, useEffect, useState } from "react";

export default function TimeIndicator() {
  const [currentTime, setCurrentTime]: [Date, Dispatch<SetStateAction<Date>>] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId); // Räumt den Timer auf, wenn die Komponente demounted wird
    };
  }, []);

  return (
    <>
      {currentTime.toLocaleTimeString()} - {currentTime.toLocaleDateString()}
    </>
  );
}
