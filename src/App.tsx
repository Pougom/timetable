import TimeIndicator from "./TimeIndicator";
import Latency from "./components/Latency";
import Timetable from "./components/timetable/Timetable";

export default function App() {
  return (
    <>
      <div className="absolute right-1 bottom-1 text-gray-500">
        <Latency />
      </div>
      <div className='flex flex-col sm:flex-col lg:flex-row w-full h-full'>
        <div className='flex flex-col lg:w-3/4 w-full'>
          <Timetable />
        </div>
        <div className="flex flex-col lg:w-1/4 w-full smallMonitoring">
          <TimeIndicator />
          <div className="hidden lg:flex">
            <img src="../src/assets/images/asta_party_vertikal.jpeg" alt="Image from URL" className="w-full h-full" />
          </div>
          <div className="lg:hidden">
            <img src="../src/assets/images/asta_party_horizontal.png" alt="Image from URL" className="w-full h-full" />
          </div>
        </div>
      </div>
    </>
  );
}
