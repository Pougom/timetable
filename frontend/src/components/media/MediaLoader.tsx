import { useEffect, useRef, useState } from "react";
import displayOptions from "../../config/displayOptions";
import { useMedia } from "../../context/MediaProvider";
import { useSettings } from "../../context/SettingsProvider";
import Media from "../../types/Media";
import MediaPreview from "./MediaPreview";

export default function MediaLoader({ displayOption }: { displayOption: string }) {
  const [selectedMediaId, setSelectedMediaId] = useState<number>(-1);
  const [initializing, setInitializing] = useState(true);

  const selectedMediaIdRef = useRef<number>(selectedMediaId);

  const { getSetting } = useSettings();

  const { mediaList, getMedia, loadMediaFile } = useMedia();

  function findNext(currentMediaId: number): Media | undefined {
    if (!mediaList.length) return undefined;

    // Find the first media that has a larger ID than currentMediaId and matches displayOption
    const newMedia = mediaList.find((media) => media.id > currentMediaId && media.display_option === displayOption);
    if (newMedia) return newMedia;

    // If no media with a larger ID was found, find the first media with displayOption
    return mediaList.find((media) => media.display_option === displayOption);
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  async function selectNext(): Promise<void> {
    const nextMedia = findNext(selectedMediaIdRef.current);

    console.debug(`${displayOption} - Selected new Media ID: ${selectedMediaIdRef.current} -> ${nextMedia?.id}`);

    if (selectedMediaIdRef.current !== nextMedia?.id && nextMedia) {
      try {
        await loadMediaFile(nextMedia.id);
        setSelectedMediaId(nextMedia.id);
      } catch (error) {
        console.error("Error loading media file:", error);
      }
    }
  }

  useEffect(() => {
    selectedMediaIdRef.current = selectedMediaId;
  }, [selectedMediaId]);

  useEffect(() => {
    const selectedMedia = getMedia(selectedMediaId);
    const duration =
      selectedMedia?.use_global_duration === true
        ? Number(getSetting("global_media_duration")?.value) * 1000
        : Number(selectedMedia?.duration) * 1000;

    console.debug(`${displayOption} - Starting interval for media selection with duration: ${duration}ms`);

    const interval = setInterval(() => {
      if (selectedMediaId >= 0 && mediaList.length && selectedMedia?.duration) {
        selectNext();
      }
    }, duration);

    return () => clearInterval(interval);
  }, [selectedMediaId, mediaList, displayOption, getMedia(selectedMediaId)?.duration]);

  useEffect(() => {
    if (initializing && mediaList.length > 0) {
      console.debug(`${displayOption} - Initial media selection`);
      selectNext();
      setInitializing(false);
    }
  }, [displayOption, mediaList, initializing, selectNext]);

  return (
    <MediaPreview
      file={getMedia(selectedMediaId)?.file}
      width={displayOptions.right.width}
      height={displayOptions.right.height}
    />
  );
}
