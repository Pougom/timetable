import { useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useEffect, useRef, useState } from "react";
import Media from "../components/media/Media";
import MediaPreview from "../components/media/MediaPreview";
import displayOptions from "../components/media/displayOptions";
import TimeIndicator from "../components/text/TimeIndicator";
import Timetable from "../components/timetable/Timetable";
import { fetchMedia, fetchMediaList } from "../services/media";

interface SelectedMedia {
  bottom: number;
  right: number;
}

export default function Home() {
  const [mediaList, setMediaList] = useState<Media[]>([]);
  const [selectedMediaId, setSelectedMediaId] = useState<{ current: SelectedMedia; next: SelectedMedia }>({
    current: { bottom: -1, right: -1 },
    next: { bottom: -1, right: -1 },
  });
  const [initializing, setInitializing] = useState(true);

  const loading = useRef(false);

  const theme = useTheme();
  const isXlUp = useMediaQuery("(min-width: 1280px)");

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

  async function loadMediaFile(media: Media): Promise<boolean> {
    console.debug(`Sync media ${media.id}...`);

    let changed = false;
    try {
      if (!media.file) {
        const fileData = await fetchMedia(media.id);
        if (fileData) {
          media.file = fileData;
          changed = true;
        }
        console.debug(`Media ${media.id} synced`);
      }
      if (changed) {
        console.debug("Media synced:", media);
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
      (media, index) => index > currentIndex && media.display_option === displayOption,
    );
    if (nextIndex === -1) {
      return mediaList.findIndex((media) => media.display_option === displayOption);
    } else {
      return nextIndex;
    }
  }

  function selectNextMediaId() {
    console.debug("Selecting next media IDs...");

    if (mediaList) {
      if (selectedMediaId.next.right === -1) {
        selectedMediaId.next.right = findNextIndex("right", -1);
        console.debug(`Selected media IDs - right: ${selectedMediaId.next.right}`);
      }
      if (selectedMediaId.next.bottom === -1) {
        selectedMediaId.next.bottom = findNextIndex("bottom", -1);
        console.debug(`Selected media IDs - bottom: ${selectedMediaId.next.bottom}`);
      }
      setSelectedMediaId({ ...selectedMediaId });
    }
  }

  useEffect(() => {
    const interval = setInterval(selectNextMediaId, 1000 * 10); // 10 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(loadMediaList, 1000 * 60 * 5); // 5 minutes
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (mediaList) {
      if (selectedMediaId.next.right !== -1)
        loadMediaFile(mediaList[selectedMediaId.next.right]).then(() => {
          selectedMediaId.current.right = selectedMediaId.next.right;
          selectedMediaId.next.right = -1;
          setSelectedMediaId(selectedMediaId);
        });
      if (selectedMediaId.next.bottom !== -1) {
        loadMediaFile(mediaList[selectedMediaId.next.bottom]).then(() => {
          selectedMediaId.current.bottom = selectedMediaId.next.bottom;
          selectedMediaId.next.bottom = -1;
          setSelectedMediaId(selectedMediaId);
        });
      }
    }
  }, [mediaList, selectedMediaId]);

  useEffect(() => {
    if (initializing) {
      loadMediaList();
    } else {
      selectNextMediaId();
    }
  }, [initializing]);

  return (
    <div className="flex h-full w-full flex-col sm:flex-col xl:flex-row">
      <div className="flex w-full grow flex-col overflow-auto">
        <Timetable />
      </div>
      <div className="flex w-full flex-col sm:flex-row xl:w-1/4 xl:min-w-80 xl:max-w-sm xl:flex-col xl:items-center xl:justify-between">
        <div className="flex h-fit flex-col items-center sm:h-full sm:w-1/3 md:w-1/2 xl:h-fit xl:w-full">
          <div className="flex h-20 w-full bg-black leading-6 text-white">
            <p className="mx-auto my-auto w-fit">
              <TimeIndicator />
            </p>
          </div>
          <div className="hidden h-full w-full items-center sm:flex">
            <img
              className="my-auto w-full p-2 md:p-5"
              src={theme.palette.mode === "dark" ? "/images/whs-logo-dark.png" : "/images/whs-logo.png"}
              alt="WHS-LOGO"
            />
          </div>
        </div>
        <div className="flex w-full overflow-y-hidden xl:flex-grow-0 xl:items-center">
          {isXlUp
            ? selectedMediaId.current.right !== -1 &&
              mediaList?.[selectedMediaId.current.right]?.file && (
                <div className="w-full xl:flex">
                  <MediaPreview
                    file={mediaList[selectedMediaId.current.right].file}
                    width={displayOptions.right.width}
                    height={displayOptions.right.height}
                  />
                </div>
              )
            : selectedMediaId.current.bottom !== -1 &&
              mediaList?.[selectedMediaId.current.bottom]?.file && (
                <div className="w-full sm:flex-col">
                  <MediaPreview
                    file={mediaList[selectedMediaId.current.bottom].file}
                    width={displayOptions.bottom.width}
                    height={displayOptions.bottom.height}
                  />
                </div>
              )}
        </div>
      </div>
    </div>
  );
}
