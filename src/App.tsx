import TimeIndicator from "./TimeIndicator";
import Latency from "./components/Latency";
import Schedule from "./timetable/Schedule";

export default function App() {
  return (
    <>
      <div className="absolute right-1 bottom-1 text-gray-500">
        <Latency />
      </div>
      <div className="flex flex-col md:flex-row h-full">
        <div className="flex-grow">
          <Schedule />
        </div>
        <div className="mt-auto md:mt-0 md:flex-grow-0 md:flex-shrink">
          <TimeIndicator />
          <img src="../src/assets/images/asta_party.jpeg" alt="Image from URL" className="w-full h-full" />
        </div>
      </div>
    </>
  );
}
