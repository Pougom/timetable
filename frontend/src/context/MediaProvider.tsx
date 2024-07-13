import { createContext, ReactNode, useContext, useEffect, useReducer } from "react";
import { fetchMedia, fetchMediaList } from "../services/media";
import Media from "../types/Media";

interface MediaContextType {
  mediaList: Media[];
  getMedia: (id: number) => Media | undefined;
  addMedia: (media: Media) => void;
  removeMedia: (id: number) => void;
  updateMedia: (media: Media) => void;
  loadMediaFile: (mediaId: number) => Promise<Media | undefined>;
  refreshMediaList: () => Promise<void>;
}

const MediaContext = createContext<MediaContextType>({
  mediaList: [],
  getMedia: () => undefined,
  addMedia: () => {},
  removeMedia: () => {},
  updateMedia: () => {},
  loadMediaFile: async () => {
    return undefined;
  },
  refreshMediaList: async () => {},
});

export const useMedia = () => useContext(MediaContext);

type MediaReducerAction =
  | { type: "ADD"; payload: Media }
  | { type: "REMOVE"; payload: { id: number } }
  | { type: "UPDATE"; payload: Media }
  | { type: "SET"; payload: Media[] };

type MediaReducerState = Media[];

function mediaReducer(state: MediaReducerState, action: MediaReducerAction): MediaReducerState {
  switch (action.type) {
    case "ADD":
      return state.some((media) => media.id === action.payload.id) ? state : [...state, action.payload];
    case "REMOVE":
      return state.filter((media) => media.id !== action.payload.id);
    case "UPDATE":
      return state.map((media) => (media.id === action.payload.id ? { ...media, ...action.payload } : media));
    case "SET":
      return action.payload;
    default:
      return state;
  }
}

export default function MediaProvider({ children }: { children: ReactNode }) {
  const [mediaList, dispatch] = useReducer(mediaReducer, []);

  function getMedia(id: number): Media | undefined {
    return mediaList.find((media) => media.id === id);
  }

  function addMedia(media: Media) {
    dispatch({ type: "ADD", payload: media });
  }

  function removeMedia(id: number) {
    dispatch({ type: "REMOVE", payload: { id } });
  }

  function updateMedia(media: Media) {
    dispatch({ type: "UPDATE", payload: media });
  }

  async function refreshMediaList() {
    console.debug(`Fetching media list ${new Date().valueOf()}ms ...`);

    const newMediaList = await fetchMediaList();

    for (const newMedia of newMediaList) {
      const oldMedia = getMedia(newMedia.id);
      if (oldMedia) {
        if (newMedia.file !== oldMedia.file) {
          newMedia.file = oldMedia.file;
        }
        updateMedia(newMedia);
      }
      addMedia(newMedia);
    }
  }

  async function loadMediaFile(mediaId: number): Promise<Media | undefined> {
    console.debug(`Sync media ${mediaId}...`);
    const media = mediaList.find((media) => media.id === mediaId);
    if (!media) {
      console.error(`Media ${mediaId} not found`);
      return undefined;
    }
    try {
      if (media.file) {
        console.debug(`Media ${mediaId} already loaded`);
      } else {
        const fileData = await fetchMedia(mediaId);
        if (fileData && media.file !== fileData) {
          media.file = fileData;
          updateMedia(media);
          console.debug(`Media ${media.id} updated`);
        }
      }
      return media;
    } catch (error) {
      console.error("Error loading media:", error);
      return undefined;
    }
  }

  useEffect(() => {
    refreshMediaList();
  }, []);

  return (
    <MediaContext.Provider
      value={{
        mediaList,
        getMedia,
        addMedia,
        removeMedia,
        updateMedia,
        loadMediaFile,
        refreshMediaList,
      }}
    >
      {children}
    </MediaContext.Provider>
  );
}
