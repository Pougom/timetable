import TimeIndicator from "../components/text/TimeIndicator";
import Timetable from "../components/timetable/Timetable";
import BackendLatency from "../components/text/Latency";

export default function Home() {
  return (
    <>
      <div className="absolute right-1 bottom-1 text-gray-500">
        <BackendLatency />
      </div>
      <div className="flex flex-col sm:flex-col xl:flex-row w-full h-full">
        <div className="flex flex-col xl:w-4/5 2xl:w-5/6 w-full grow overflow-auto">
          <Timetable />
        </div>
        <div className="flex flex-col xl:items-center sm:flex-row xl:flex-col xl:w-1/5 2xl:w-1/6 w-full smallMonitoring">
          <div className="sm:w-1/3 md:w-1/2 h-full xl:w-full flex flex-col">
            <div className="p-3 bg-slate-700">
              <p className="w-40 text-white mx-auto text-center">
                <TimeIndicator />
              </p>
            </div>
            <div className="hidden sm:flex grow h-auto w-full xl:w-auto xl:h-full items-center">
              <img
                src="/images/whs-logo.png"
                alt="Image from URL"
                className="w-full"
              />
            </div>
          </div>
          <div className="flex xl:items-center w-full">
            <div className="hidden xl:flex w-full">
              <img
                src="/images/asta-hz.png"
                alt="Image from URL"
                className="w-full"
              />
            </div>
            <div className="xl:hidden sm:flex-col w-full">
              <img
                src="/images/asta-vk.png"
                alt="Image from URL"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
