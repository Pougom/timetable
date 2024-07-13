import { useMediaQuery } from "@mui/material";
import { useEffect, useState } from "react";
import { useMedia } from "../../context/MediaProvider";
import Media from "../../types/Media";
import MediaPreview from "./MediaPreview";
import displayOptions from "./displayOptions";

interface SelectedMedia {
  bottom?: Media;
  right?: Media;
}

export default function MediaLoader() {
  const [selectedMedia, setSelectedMedia] = useState<{ current: SelectedMedia; next: SelectedMedia }>({
    current: { bottom: undefined, right: undefined },
    next: { bottom: undefined, right: undefined },
  });

  const isXlUp = useMediaQuery("(min-width: 1280px)");

  const { mediaList, loadMediaFile, refreshMediaList } = useMedia();

  function findNext(displayOption: string, oldMedia: Media | undefined): Media | undefined {
    if (!mediaList.length) return undefined;

    let media;

    if (oldMedia?.id) {
      media = mediaList.find((media) => media.id > oldMedia.id && media.display_option === displayOption);
    }

    if (media === undefined) {
      media = mediaList.find((media) => media.display_option === displayOption);
    }
    return media;
  }

  function selectNextMediaId() {
    console.debug("Selecting next media IDs...");

    if (mediaList) {
      selectedMedia.next.right = findNext("right", selectedMedia.next.right);
      console.debug(`Selected media IDs - right: ${selectedMedia.next.right}`);

      selectedMedia.next.bottom = findNext("bottom", selectedMedia.next.bottom);
      console.debug(`Selected media IDs - bottom: ${selectedMedia.next.bottom}`);

      setSelectedMedia({ ...selectedMedia });
    }
  }

  useEffect(() => {
    const interval = setInterval(selectNextMediaId, 1000 * 10); // 10 seconds

    selectNextMediaId();

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(refreshMediaList, 1000 * 60 * 5); // 5 minutes
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (mediaList) {
      if (selectedMedia.next.right)
        loadMediaFile(selectedMedia.next.right.id).then((media) => {
          selectedMedia.current.right = media;
          selectedMedia.next.right = undefined;
          setSelectedMedia({ ...selectedMedia });
        });
      if (selectedMedia.next.bottom) {
        loadMediaFile(selectedMedia.next.bottom.id).then((media) => {
          selectedMedia.current.bottom = media;
          selectedMedia.next.bottom = undefined;
          setSelectedMedia({ ...selectedMedia });
        });
      }
    }
  }, [loadMediaFile, mediaList, selectedMedia]);

  return (
    <div className="flex w-full overflow-y-hidden xl:flex-grow-0 xl:items-center">
      {isXlUp
        ? selectedMedia.current.right &&
          selectedMedia.current.right?.file && (
            <div className="w-full xl:flex">
              <MediaPreview
                file={selectedMedia.current.right?.file}
                width={displayOptions.right.width}
                height={displayOptions.right.height}
              />
            </div>
          )
        : selectedMedia.current.bottom &&
          selectedMedia.current.bottom?.file && (
            <div className="w-full sm:flex-col">
              <MediaPreview
                file={selectedMedia.current.bottom?.file}
                width={displayOptions.bottom.width}
                height={displayOptions.bottom.height}
              />
            </div>
          )}
    </div>
  );
}
