import axios, { AxiosError } from "axios";
import { ChangeEvent, useEffect, useState } from "react";

import { Box, Button, FormControl, InputLabel, NativeSelect } from "@mui/material";

import LoadingPage from "../../pages/LoadingPage";
import { fetchMedia, fetchMediaList } from "../../services/media";
import Media from "../../types/Media";
import MediaPreview from "./MediaPreview";

export default function MediaLibrary() {
  const [mediaList, setMediaList] = useState<Media[] | null>(null);
  const [selectedMediaId, setSelectedMediaId] = useState<number>(-1);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    const loadMediaList = async () => {
      try {
        const mediaList = await fetchMediaList();
        setMediaList(mediaList);
      } catch (error) {
        console.error("Error fetching media list:", error);
      }
    };

    loadMediaList();
  }, []);

  useEffect(() => {
    const loadMedia = async (id: number) => {
      try {
        const media = await fetchMedia(id);
        setFile(media);
      } catch (error) {
        console.error("Error fetching media:", error);
      }
    };

    if (selectedMediaId !== -1) {
      loadMedia(selectedMediaId);
    } else {
      setFile(null);
    }
  }, [selectedMediaId]);

  async function handleDelete() {
    if (selectedMediaId === -1 || !mediaList) return;

    const media = mediaList.find((m) => m.id === selectedMediaId);
    if (!media) return;

    try {
      await axios.delete(`/api/media/${media.id}`);
      alert(`Media ${media.name} deleted successfully`);
      setMediaList(mediaList.filter((m) => m.id !== media.id));
      setSelectedMediaId(-1);
    } catch (error) {
      console.error("Error deleting media:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const data = axiosError.response?.data as { message?: string };
        alert(data?.message || "Error deleting media");
      }
    }
  }

  function handleSelectChange(e: ChangeEvent<HTMLSelectElement>) {
    setSelectedMediaId(Number(e.target.value));
  }

  if (!mediaList) {
    return <LoadingPage />;
  }

  return (
    <div className="space-y-5">
      <div className="flex space-x-5">
        <Box sx={{ width: "100%" }}>
          <FormControl fullWidth>
            <InputLabel variant="standard" htmlFor="uncontrolled-native">
              Media
            </InputLabel>
            <NativeSelect
              inputProps={{
                name: "media",
                id: "uncontrolled-native",
              }}
              value={selectedMediaId}
              onChange={handleSelectChange}
            >
              <option value={-1}>None</option>
              {mediaList.map((media) => (
                <option key={media.id} value={media.id}>
                  {media.name} - {media.display_option}
                </option>
              ))}
            </NativeSelect>
          </FormControl>
        </Box>

        <Button
          variant="contained"
          className="w-32 min-w-fit"
          color="error"
          disabled={selectedMediaId === -1}
          onClick={handleDelete}
        >
          Delete
        </Button>
      </div>

      {file && (
        <div className="flex flex-col items-center">
          <MediaPreview file={file} width={"50%"} />
        </div>
      )}
    </div>
  );
}
