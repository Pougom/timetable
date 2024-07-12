import { useEffect, useRef, useState } from "react";
import { fetchMedia, fetchMediaList } from "../../services/media";
import Media from "../media/Media";
import MediaPreview from "./MediaPreview";
import displayOptions from "./displayOptions";

interface SelectedMedia {
  bottom: number;
  right: number;
  fullscreen: number;
}

export default function FullScreenMediaLoader() {
  const [mediaList, setMediaList] = useState<Media[]>([]);
  const [selectedMediaId, setSelectedMediaId] = useState<{ current: SelectedMedia; next: SelectedMedia }>({
    current: { bottom: -1, right: -1, fullscreen: -1 },
    next: { bottom: -1, right: -1, fullscreen: -1 },
  });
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
      if (selectedMediaId.next.fullscreen === -1) {
        selectedMediaId.next.fullscreen = findNextIndex("fullscreen", -1);
        console.debug(`Selected media IDs - fullscreen: ${selectedMediaId.next.fullscreen}`);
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
      if (selectedMediaId.next.fullscreen !== -1) {
        loadMediaFile(mediaList[selectedMediaId.next.fullscreen]).then(() => {
          selectedMediaId.current.fullscreen = selectedMediaId.next.fullscreen;
          selectedMediaId.next.fullscreen = -1;
          setSelectedMediaId(selectedMediaId);
        });
      }
      if (selectedMediaId.next.bottom !== -1) {
        loadMediaFile(mediaList[selectedMediaId.next.bottom]).then(() => {
          selectedMediaId.current.bottom = selectedMediaId.next.bottom;
          selectedMediaId.next.bottom = -1;
          setSelectedMediaId(selectedMediaId);
        });
      }
      if (selectedMediaId.next.right !== -1) {
        loadMediaFile(mediaList[selectedMediaId.next.right]).then(() => {
          selectedMediaId.current.right = selectedMediaId.next.right;
          selectedMediaId.next.right = -1;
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
    <div className="w-full overflow-y-hidden text-center xl:items-center">
      <div className="p-5">
        <p>Heute keine Termine </p>
      </div>
      {selectedMediaId.current.fullscreen !== -1 && mediaList?.[selectedMediaId.current.fullscreen]?.file && (
        <div className="w-full xl:flex">
          <MediaPreview
            file={mediaList[selectedMediaId.current.fullscreen].file}
            width={displayOptions.fullscreen.width}
            height={displayOptions.fullscreen.height}
          />
        </div>
      )}
    </div>
  );
}
