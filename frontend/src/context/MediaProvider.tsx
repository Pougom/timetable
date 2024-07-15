import { createContext, ReactNode, useContext, useEffect, useReducer, useState } from "react";
import LoadingPage from "../pages/LoadingPage";
import { fetchMedia, fetchMediaList } from "../services/media";
import Media from "../types/Media";

interface MediaContextType {
  mediaList: Media[];
  getMedia: (id: number) => Media | undefined;
  loadMediaFile: (mediaId: number) => Promise<Media | undefined>;
  refreshMediaList: () => Promise<void>;
}

const MediaContext = createContext<MediaContextType>({
  mediaList: [],
  getMedia: () => undefined,
  loadMediaFile: async () => {
    return undefined;
  },
  refreshMediaList: async () => {},
});

export const useMedia = () => useContext(MediaContext);

type MediaReducerAction = { type: "ADD_FILE_DATA"; payload: Media } | { type: "SET"; payload: Media[] };

type MediaReducerState = Media[];

function mediaReducer(state: MediaReducerState, action: MediaReducerAction): MediaReducerState {
  switch (action.type) {
    case "ADD_FILE_DATA": {
      return state.map((m) => (m.id === action.payload.id ? action.payload : m));
    }
    case "SET":
      return action.payload;
    default:
      return state;
  }
}

export default function MediaProvider({ children }: { children: ReactNode }) {
  const [mediaList, dispatch] = useReducer(mediaReducer, []);
  const [loading, setLoading] = useState(true);

  function getMedia(id: number): Media | undefined {
    return mediaList.find((media) => media.id === id);
  }

  async function refreshMediaList() {
    console.debug(`Fetching media list ${new Date().valueOf()}ms ...`);

    try {
      const newMediaList = await fetchMediaList();
      let changed = false;
      const oldMediaMap = new Map(mediaList.map((media) => [media.id, media]));
      const updatedMediaList: Media[] = [];

      for (const newMedia of newMediaList) {
        const oldMedia = oldMediaMap.get(newMedia.id);
        if (!oldMedia) {
          changed = true;
        } else {
          if (!newMedia.file && oldMedia.file) {
            newMedia.file = oldMedia.file;
          }
          oldMediaMap.delete(newMedia.id);
        }
        updatedMediaList.push(newMedia);
      }

      if (changed || oldMediaMap.size > 0) {
        dispatch({ type: "SET", payload: updatedMediaList });
      }
    } catch (error) {
      console.error("Error fetching media list:", error);
    }
  }

  async function loadMediaFile(mediaId: number): Promise<Media | undefined> {
    console.debug(`Sync media ${mediaId}...`);
    const media = getMedia(mediaId);
    if (!media) {
      console.error(`Media ${mediaId} not found`);
      return undefined;
    }
    if (media.file) {
      console.debug(`Media ${mediaId} already loaded`);
    } else {
      const fileData = await fetchMedia(mediaId);
      if (fileData && media.file !== fileData) {
        media.file = fileData;
        dispatch({ type: "ADD_FILE_DATA", payload: media });
        console.debug(`Media ${media.id} updated`);
      }
    }
    return media;
  }

  useEffect(() => {
    refreshMediaList().finally(() => setLoading(false));
  }, []);

  // TODO: Refresh will only start if no file was loaded and intervall was not started again
  useEffect(() => {
    console.debug("Starting interval for media list refresh");
    const interval = setInterval(refreshMediaList, 1000 * 60); // 1 minutes
    return () => clearInterval(interval);
  }, [mediaList]);

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <MediaContext.Provider
      value={{
        mediaList,
        getMedia,
        loadMediaFile,
        refreshMediaList,
      }}
    >
      {children}
    </MediaContext.Provider>
  );
}
