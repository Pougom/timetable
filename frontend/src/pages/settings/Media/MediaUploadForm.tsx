import { Box, Button, FormControl, Grid, InputLabel, NativeSelect, TextField } from "@mui/material";
import axios, { AxiosError } from "axios";
import { BaseSyntheticEvent, ChangeEvent, FormEvent, useEffect, useState } from "react";
import UploadFile from "../../../components/input/UploadFile";
import MediaPreview from "../../../components/media/MediaPreview";
import displayOptions from "../../../config/displayOptions";
import { useMedia } from "../../../context/MediaProvider";
import DisplayOption from "../../../types/DisplayOption";

export default function UploadMediaForm() {
  const [formState, setFormState] = useState({
    file: null as File | null,
    mediaName: "",
    displayOption: "fullscreen",
  });
  const [mediaDimensions, setMediaDimensions] = useState({ width: 0, height: 0 });

  const { refreshMediaList } = useMedia();

  function handleFileChange(e: BaseSyntheticEvent) {
    if (e.target?.files?.length > 0) {
      setFormState((prevState) => ({
        ...prevState,
        file: e.target.files[0],
      }));
    }
  }

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  function handleSelectChange(e: ChangeEvent<HTMLSelectElement>) {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const { file, mediaName, displayOption } = formState;

    if (!file) {
      alert("Please select a file");
      return;
    }

    if (!mediaName) {
      alert("Please enter a media name");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("displayOption", displayOption);
    formData.append("mediaName", mediaName);

    try {
      await axios.post("/api/media", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("File uploaded successfully!");
      setFormState({
        file: null,
        mediaName: "",
        displayOption: "fullscreen",
      });
      refreshMediaList();
    } catch (error) {
      console.error("Error uploading file:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const data = axiosError.response?.data as { message?: string };
        alert(data?.message || "Error uploading file");
      }
    }
  }

  useEffect(() => {
    const option = displayOptions[formState.displayOption as keyof typeof displayOptions] as DisplayOption;
    if (option) {
      setMediaDimensions({ width: option.width, height: option.height });
    } else {
      setMediaDimensions({ width: 0, height: 0 });
    }
  }, [formState.displayOption]);

  return (
    <div className="flex w-full flex-col space-y-10">
      <form onSubmit={handleSubmit} className="flex flex-col justify-center space-y-5">
        <UploadFile onChange={handleFileChange}>Upload Media</UploadFile>

        <Grid container columnSpacing={3}>
          <Grid item xs={6}>
            <TextField
              id="standard-basic"
              variant="standard"
              label="Media Name"
              name="mediaName"
              value={formState.mediaName}
              fullWidth
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={6}>
            <Box>
              <FormControl fullWidth>
                <InputLabel variant="standard" htmlFor="displayOption">
                  Anzeige Option
                </InputLabel>
                <NativeSelect
                  inputProps={{
                    name: "displayOption",
                    id: "displayOption",
                  }}
                  value={formState.displayOption}
                  onChange={handleSelectChange}
                >
                  {Object.values(displayOptions).map((option: DisplayOption) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </NativeSelect>
              </FormControl>
            </Box>
          </Grid>
        </Grid>

        <Button type="submit" variant="contained">
          Upload
        </Button>
      </form>

      {formState.file && (
        <div className="flex flex-col items-center">
          <h2>Preview:</h2>
          <MediaPreview file={formState.file} width={mediaDimensions.width} height={mediaDimensions.height} />
        </div>
      )}
    </div>
  );
}
