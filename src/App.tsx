import TimeIndicator from "./TimeIndicator";
import Latency from "./components/Latency";
import Timetable from "./components/timetable/Timetable";

export default function App() {
  return (
    <>
      <div className="absolute right-1 bottom-1 text-gray-500">
        <Latency />
      </div>
      <div className='flex flex-col sm:flex-col xl:flex-row w-full h-full overflow-auto'>
        <div className='flex flex-col xl:w-4/5 2xl:w-5/6 w-full'>
          <Timetable />
        </div>
        <div className="flex flex-col sm:flex-row xl:flex-col xl:w-1/5 2xl:w-1/6 w-full smallMonitoring">
          <div className="sm:w-1/3 h-full xl:w-full">
            <TimeIndicator />
            <div className="hidden sm:flex">
              <img src="../src/assets/images/whs-logo.png" alt="Image from URL" className="w-full h-full" />
            </div>
          </div>
          <div className="hidden xl:flex xl:w-full">
            <img src="../src/assets/images/asta-hz.png" alt="Image from URL" className="w-full h-full" />
          </div>
          <div className="xl:hidden sm:flex-col sm:w-2/3 ">
            <img src="../src/assets/images/asta-vk.png" alt="Image from URL" className="w-full h-full" />
          </div>
        </div>
        
      </div>
    </>
  );
}
