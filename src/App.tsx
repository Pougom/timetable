import TimeIndicator from "./TimeIndicator";
import Latency from "./components/Latency";
import ScheduleFetcher from "./components/ScheduleFetcher";
import Schedule from "./timetable/Schedule";

export default function App() {
  return (
    <>
      <div className="absolute right-1 bottom-1 text-gray-500">
        <Latency />
      </div>
      <div className='flex flex-col sm:flex-col lg:flex-row w-full h-full'>
        <div className='flex flex-col lg:w-3/4 w-full'>
          <ScheduleFetcher />
        </div>
        <div className='flex flex-col lg:w-1/4 w-full'>
          <TimeIndicator />
        </div>
      </div>
    </>
  );
}
