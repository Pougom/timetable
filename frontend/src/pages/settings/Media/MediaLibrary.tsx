import { Box, Button, FormControl, InputLabel, NativeSelect } from "@mui/material";
import axios, { AxiosError } from "axios";
import { ChangeEvent, useEffect, useState } from "react";
import { useMedia } from "../../../context/MediaProvider";
import { useMessage } from "../../../context/MessageProvider";
import Media from "../../../types/Media";
import LoadingPage from "../../LoadingPage";
import MediaEditForm from "./MediaEditForm";
import MediaUploadForm from "./MediaUploadForm";

export default function MediaLibrary() {
  const [selectedMediaId, setSelectedMediaId] = useState<number>(-1);
  const [selectedMedia, setSelectedMedia] = useState<Media | undefined>(undefined);

  const { mediaList, getMedia, refreshMediaList, loadMediaFile } = useMedia();
  const { showMessage } = useMessage();

  useEffect(() => {
    if (selectedMediaId !== -1 && selectedMediaId !== selectedMedia?.id) {
      loadMediaFile(selectedMediaId).then((media) => setSelectedMedia(media));
    }
  }, [selectedMediaId, selectedMedia]);

  function resetSelectedMedia() {
    setSelectedMediaId(-1);
    setSelectedMedia(undefined);
  }

  async function handleDelete() {
    if (selectedMediaId === -1) return;

    const media = getMedia(selectedMediaId);
    if (!media) return;

    try {
      await axios.delete(`/api/media/${media.id}`);
      await refreshMediaList();
      setSelectedMediaId(-1);
      showMessage(`Media ${media.name} deleted successfully`, "success");
    } catch (error) {
      console.error("Error deleting media:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const data = axiosError.response?.data as { message?: string };
        showMessage(data?.message || "Error deleting media", "error");
      }
    }
  }

  function handleSelectChange(e: ChangeEvent<HTMLSelectElement>) {
    setSelectedMedia(undefined);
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
              <option value={-1}></option>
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

      {selectedMedia ? (
        selectedMedia?.file ? (
          <MediaEditForm media={selectedMedia} resetSelectedMedia={resetSelectedMedia} />
        ) : (
          <LoadingPage />
        )
      ) : (
        <MediaUploadForm />
      )}
    </div>
  );
}
