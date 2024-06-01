import { useEffect, useRef, useState } from "react";

import { fetchMedia, fetchMediaList } from "../services/media";
import TimeIndicator from "../components/text/TimeIndicator";
import Timetable from "../components/timetable/Timetable";
import MediaPreview from "../components/media/MediaPreview";
import Media from "../components/media/Media";

export default function Home() {
  const [mediaList, setMediaList] = useState<Media[]>([]);
  const [selectedMediaId, setSelectedMediaId] = useState<{ bottom: number; right: number }>({ bottom: -1, right: -1 });
  const [initializing, setInitializing] = useState(true);

  const loading = useRef(false);

  async function loadMediaList() {
    if (loading.current) {
      return;
    }

    loading.current = true;
    console.debug(`Fetching media list ${new Date().valueOf()}ms ...`);

    try {
      const newMediaList = await fetchMediaList();
      const oldMediaMap = new Map(mediaList.map((media) => [media.id, media]));
      let changed = false;
      const updatedMediaList: Media[] = [];

      for (const newMedia of newMediaList) {
        const oldMedia = oldMediaMap.get(newMedia.id);
        if (!oldMedia) {
          changed = true;
          updatedMediaList.push(newMedia);
        } else {
          if (!newMedia.file && oldMedia.file) {
            newMedia.file = oldMedia.file;
          }
          updatedMediaList.push(newMedia);
          oldMediaMap.delete(newMedia.id);
        }
      }

      if (changed) {
        if (updatedMediaList.find((media: Media) => !media.file)) {
          const changedFiles = await loadMediaFile(updatedMediaList);

          console.debug("Media list updated (changedFiles=", changedFiles, ")...", updatedMediaList);
        } else {
          console.debug("Media list updated ...", updatedMediaList);
        }
        mediaList.splice(0, mediaList.length);
        for (const media of updatedMediaList) {
          mediaList.push(media);
        }
        setMediaList([...mediaList]);
      }
    } catch (error) {
      console.error("Error fetching media list:", error);
    } finally {
      loading.current = false;
      if (initializing) {
        setInitializing(false);
      }
    }
  }

  async function loadMediaFile(list: Media[]): Promise<boolean> {
    console.debug("Sync media...");

    let changed = false;
    try {
      for (const media of list) {
        if (!media.file) {
          const fileData = await fetchMedia(media.id);
          if (fileData) {
            media.file = fileData;
            changed = true;
          }
          console.debug(`Media ${media.id} synced`);
        }
      }
      if (changed) {
        console.debug("Media synced:", list);
        return true;
      }
    } catch (error) {
      console.error("Error loading media:", error);
    }
    return false;
  }

  function findNextIndex(displayOption: string, currentIndex: number): number {
    if (!mediaList.length) return -1;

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
    console.debug("Selecting next media IDs...");

    const nextBottomIndex = findNextIndex("bottom", selectedMediaId.bottom);
    const nextRightIndex = findNextIndex("right", selectedMediaId.right);

    selectedMediaId.bottom = nextBottomIndex;
    selectedMediaId.right = nextRightIndex;
    setSelectedMediaId({ ...selectedMediaId });

    console.debug(`Selected media IDs: bottom: ${nextBottomIndex}, right: ${nextRightIndex}`);
    console.debug("Media list:", mediaList);
  }

  useEffect(() => {
    const interval = setInterval(selectNextMediaId, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(loadMediaList, 1000 * 60 * 5);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (initializing) {
      loadMediaList();
    } else {
      selectNextMediaId();
    }
  }, [initializing]);

  return (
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
        <div className="flex xl:items-center w-full overflow-hidden">
          <div className="hidden xl:flex w-full">
            {selectedMediaId.right !== -1 && mediaList?.[selectedMediaId.right]?.file && (
              <MediaPreview file={mediaList[selectedMediaId.right].file} />
            )}
          </div>
          <div className="xl:hidden sm:flex-col w-full">
            {selectedMediaId.bottom !== -1 && mediaList?.[selectedMediaId.bottom]?.file && (
              <MediaPreview file={mediaList[selectedMediaId.bottom].file} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
