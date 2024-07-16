import { useTheme } from "@mui/material/styles";
import MediaLoader from "../components/media/MediaLoader";
import TimeIndicator from "../components/text/TimeIndicator";
import Timetable from "../components/timetable/Timetable";

export default function Home() {
  const theme = useTheme();

  return (
    <div className="flex h-full w-full flex-col sm:flex-col xl:flex-row">
      <div className="flex w-full grow flex-col overflow-auto">
        <Timetable />
      </div>
      <div className="flex w-full flex-col sm:flex-row xl:w-1/4 xl:min-w-80 xl:max-w-sm xl:flex-col xl:items-center xl:justify-between">
        <div className="flex h-fit min-w-48 flex-col items-center text-nowrap sm:h-full sm:w-1/2 xl:h-fit xl:w-full 2xl:min-w-72">
          <div className="flex h-20 w-full bg-black leading-6 text-white">
            <p className="mx-auto my-auto w-fit font-bold lg:text-lg xl:text-xl 2xl:text-2xl">
              <TimeIndicator />
            </p>
          </div>
          <div className="hidden h-full w-full items-center sm:flex">
            <img
              className="my-auto w-full p-2 sm:p-5"
              src={theme.palette.mode === "dark" ? "/images/whs-logo-dark.png" : "/images/whs-logo.png"}
              alt="WHS-LOGO"
            />
          </div>
        </div>
        <div className="flex w-full overflow-y-hidden xl:flex-grow-0 xl:items-center">
          <div className="hidden w-full xl:flex">
            <MediaLoader displayOption="right" />
          </div>
          <div className="w-full sm:flex-col xl:hidden">
            <MediaLoader displayOption="bottom" />
          </div>
        </div>
      </div>
    </div>
  );
}
