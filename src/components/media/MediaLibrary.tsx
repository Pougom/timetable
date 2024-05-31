import { useEffect, useState } from "react";
import axios from "axios";

import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import NativeSelect from "@mui/material/NativeSelect";

import LoadingPage from "../../pages/LoadingPage";
import MediaPreview from "./MediaPreview";
import Media from "./Media";
import { Button } from "@mui/material";

export default function MediaLibrary() {
  const [mediaList, setMediaList] = useState<Media[] | null>(null);
  const [selectedMediaId, setSelectedMediaId] = useState(-1);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    const fetchMediaList = async () => {
      try {
        const res = await axios.get("/api/media");
        setMediaList(res.data);
      } catch (error) {
        console.error("Error fetching media list:", error);
      }
    };

    fetchMediaList();
  }, []);

  useEffect(() => {
    const fetchMedia = async () => {
      if (selectedMediaId === -1 || !mediaList) return;

      if (selectedMediaId) {
        const media = mediaList.find((m) => m.id === selectedMediaId) as Media;
        try {
          const res = await axios.get(`/api/media/${media.id}`, {
            responseType: "blob",
          });
          const file = new File([res.data], media.file_name, {
            type: res.data.type,
          });
          setFile(file);
        } catch (error) {
          console.error("Error fetching media:", error);
        }
      }
    };

    if (selectedMediaId === -1 || !mediaList) {
      setFile(null);
      return;
    }

    fetchMedia();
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
      alert(error?.response?.data?.message || "Error deleting media");
    }
  }

  if (!mediaList) {
    return <LoadingPage />;
  }

  function handleChange(e) {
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
              onChange={handleChange}
            >
              <option value={-1}>None</option>
              {mediaList.map((media) => (
                <option value={media.id}>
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
