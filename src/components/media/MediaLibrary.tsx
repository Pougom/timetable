import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";

import { Button, Box, InputLabel, FormControl, NativeSelect } from "@mui/material";

import LoadingPage from "../../pages/LoadingPage";
import MediaPreview from "./MediaPreview";
import { fetchMedia, fetchMediaList } from "../../services/media";
import Media from "./Media";

export default function MediaLibrary() {
  const [mediaList, setMediaList] = useState<Media[] | null>(null);
  const [selectedMediaId, setSelectedMediaId] = useState(-1);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    fetchMediaList().then((mediaList) => {
      setMediaList(mediaList);
    });
  }, []);

  useEffect(() => {
    if (selectedMediaId === -1) {
      setFile(null);
      return;
    }

    fetchMedia(selectedMediaId).then((media) => {
      if (media) setFile(media);
    });
  }, [selectedMediaId]);

  async function handleDelete() {
    if (selectedMediaId === -1 || !mediaList) return;

    const media = mediaList.find((m) => m.id === selectedMediaId) as Media;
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
              onChange={(e) => setSelectedMediaId(Number(e.target.value))}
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
          className="min-w-fit w-32"
          color="error"
          disabled={selectedMediaId == -1}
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
