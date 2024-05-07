import { Dispatch, SetStateAction, useEffect, useState } from 'react';

export default function TimeIndicator() {
  const [currentTime, setCurrentTime]: [Date, Dispatch<SetStateAction<Date>>] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId); // Räumt den Timer auf, wenn das Komponente demounted wird
    };
  }, []);

  return (
    <div className="p-3 bg-slate-700">
      <p className='w-40 text-white mx-auto text-center'>{currentTime.toLocaleTimeString()} - {currentTime.toLocaleDateString()}</p>
    </div>
  );
}

