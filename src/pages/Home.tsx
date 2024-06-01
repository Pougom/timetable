import { useEffect, useState } from "react";

import TimeIndicator from "../components/text/TimeIndicator";
import Latency from "../components/text/Latency";
import Timetable from "../components/timetable/Timetable";
import Media from "../components/media/Media";
import { fetchMedia, fetchMediaList } from "../services/media";
import MediaPreview from "../components/media/MediaPreview";

export default function Home() {
  const [mediaList, setMediaList] = useState<Media[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMediaIdBottom, setSelectedMediaIdBottom] = useState(-1);
  const [selectedMediaIdRight, setSelectedMediaIdRight] = useState(-1);

  async function loadMediaList() {
    const mediaList = await fetchMediaList();
    setMediaList(mediaList);

    setLoading(false);

    loadMedia();
  }

  async function loadMedia() {
    if (mediaList) {
      const list = [...mediaList]; // Create a copy of the mediaList
      for (const media of list) {
        if (!media.file) {
          const fileData = await fetchMedia(media.id);
          if (fileData) {
            media.file = fileData;
          }
        }
      }
      setMediaList(list);
    }
  }

  function findNextIndex(displayOption: string, currentIndex: number) {
    if (!mediaList) return -1;

    const nextIndex = mediaList.findIndex(
      (media, index) => index > currentIndex && media.display_option === displayOption
    );
    if (nextIndex === -1) {
      return mediaList.findIndex((media) => media.display_option === displayOption);
    } else {
      return nextIndex;
    }
  }

  function selectNextMediaId() {
    setSelectedMediaIdBottom((prevIndex) => findNextIndex("bottom", prevIndex));
    setSelectedMediaIdRight((prevIndex) => findNextIndex("right", prevIndex));
  }

  useEffect(() => {
    // Init Media List
    loadMediaList();

    // Set Interval for Media Change
    const interval = setInterval(selectNextMediaId, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Initial Selection
    if (!loading) selectNextMediaId();
  }, [loading]);

  return (
    <>
      <div className="absolute right-1 bottom-1 text-gray-500">
        <Latency />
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
              <img src="/images/whs-logo.png" alt="WHS-LOGO" className="w-full" />
            </div>
          </div>
          <div className="flex xl:items-center w-full">
            <div className="hidden xl:flex w-full">
              {selectedMediaIdRight !== -1 && mediaList?.[0]?.file && (
                <MediaPreview file={mediaList?.[selectedMediaIdRight]?.file} />
              )}
            </div>
            <div className="xl:hidden sm:flex-col w-full">
              {selectedMediaIdBottom !== -1 && mediaList?.[0]?.file && (
                <MediaPreview file={mediaList?.[selectedMediaIdBottom]?.file} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
