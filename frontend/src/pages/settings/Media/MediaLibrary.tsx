import axios, { AxiosError } from "axios";
import { ChangeEvent, useEffect, useState } from "react";

import { Box, Button, FormControl, InputLabel, NativeSelect } from "@mui/material";

import MediaPreview from "../../../components/media/MediaPreview";
import { useMedia } from "../../../context/MediaProvider";
import LoadingPage from "../../LoadingPage";

export default function MediaLibrary() {
  const [selectedMediaId, setSelectedMediaId] = useState<number>(-1);

  const { mediaList, getMedia, refreshMediaList, loadMediaFile } = useMedia();

  useEffect(() => {
    if (selectedMediaId !== -1) {
      loadMediaFile(selectedMediaId);
    }
  }, [selectedMediaId, mediaList]);

  async function handleDelete() {
    if (selectedMediaId === -1) return;

    const media = getMedia(selectedMediaId);
    if (!media) return;

    try {
      await axios.delete(`/api/media/${media.id}`);
      await refreshMediaList();
      setSelectedMediaId(-1);
      alert(`Media ${media.name} deleted successfully`);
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

      {selectedMediaId !== -1 &&
        (getMedia(selectedMediaId)?.file ? (
          <div className="flex flex-col items-center">
            <MediaPreview file={getMedia(selectedMediaId)?.file} width={"50%"} />
          </div>
        ) : (
          <LoadingPage />
        ))}
    </div>
  );
}
