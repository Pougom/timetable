import { useEffect, useState } from "react";
import displayOptions from "../../config/displayOptions";
import { useMedia } from "../../context/MediaProvider";
import MediaPreview from "../../pages/settings/Media/MediaPreview";
import Media from "../../types/Media";

export default function MediaLoader({ displayOption }: { displayOption: string }) {
  const [selectedMediaId, setSelectedMediaId] = useState<number>(-1);

  const { mediaList, getMedia, loadMediaFile, refreshMediaList } = useMedia();

  function findNext(currentMediaId: number): Media | undefined {
    if (!mediaList.length) return undefined;

    // Finde das erste Medium, das eine größere ID als currentMediaId hat und displayOption entspricht
    const newMedia = mediaList.find((media) => media.id > currentMediaId && media.display_option === displayOption);
    if (newMedia) return newMedia;

    // Falls kein Medium mit größerer ID gefunden wurde, finde das erste Medium mit displayOption
    return mediaList.find((media) => media.display_option === displayOption);
  }

  async function selectNext(): Promise<void> {
    const nextMedia = findNext(selectedMediaId);

    console.debug(`Selected media ID - ${displayOption} - old: ${selectedMediaId}, new: ${nextMedia?.id}`);

    if (selectedMediaId !== nextMedia?.id && nextMedia) {
      try {
        await loadMediaFile(nextMedia.id);
        setSelectedMediaId(nextMedia.id);
      } catch (error) {
        console.error("Error loading media file:", error);
      }
    }
  }

  useEffect(() => {
    const interval = setInterval(selectNext, 1000 * 10); // 10 seconds
    return () => clearInterval(interval);
  }, [selectedMediaId]);

  useEffect(() => {
    const interval = setInterval(refreshMediaList, 1000 * 60 * 5); // 5 minutes
    return () => clearInterval(interval);
  }, [selectedMediaId]);

  useEffect(() => {
    selectNext();
  }, [mediaList]);

  return (
    <MediaPreview
      file={getMedia(selectedMediaId)?.file}
      width={displayOptions.right.width}
      height={displayOptions.right.height}
    />
  );
}
