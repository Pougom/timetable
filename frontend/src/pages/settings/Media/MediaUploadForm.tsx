import { Box, Button, FormControl, Grid, InputLabel, LinearProgress, NativeSelect, TextField } from "@mui/material";
import axios, { AxiosError } from "axios";
import { BaseSyntheticEvent, ChangeEvent, FormEvent, useEffect, useState } from "react";
import UploadFile from "../../../components/input/UploadFile";
import MediaPreview from "../../../components/media/MediaPreview";
import displayOptions from "../../../config/displayOptions";
import { useMedia } from "../../../context/MediaProvider";
import DisplayOption from "../../../types/DisplayOption";

export default function UploadMediaForm() {
  const [uploadFormData, setUploadFormData] = useState({
    file: null as File | null,
    mediaName: "",
    displayOption: "fullscreen",
    duration: 10 as number,
  });
  const [mediaDimensions, setMediaDimensions] = useState({ width: 0, height: 0 });
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const { refreshMediaList } = useMedia();

  function handleFileChange(e: BaseSyntheticEvent) {
    if (e.target?.files?.length > 0) {
      setUploadFormData((prevState) => ({
        ...prevState,
        file: e.target.files[0],
      }));
    }
  }

  function handleDurationChange(e: BaseSyntheticEvent) {
    setUploadFormData((prevState) => ({
      ...prevState,
      duration: Number(e.target.value),
    }));
  }

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setUploadFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  function handleSelectChange(e: ChangeEvent<HTMLSelectElement>) {
    const { name, value } = e.target;
    setUploadFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setUploadProgress(0);

    const { file, mediaName, displayOption, duration } = uploadFormData;

    if (!file) {
      alert("Please select a file");
      setLoading(false);
      return;
    }

    if (!mediaName) {
      alert("Please enter a media name");
      setLoading(false);
      return;
    }

    if (!duration) {
      alert("Please enter a duration");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("displayOption", displayOption);
    formData.append("mediaName", mediaName);
    formData.append("duration", duration.toString());

    try {
      await axios.post("/api/media", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          console.log(progressEvent);
          if (progressEvent.total) {
            const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(progress);
          }
        },
      });
      alert("File uploaded successfully!");
      setUploadFormData({
        file: null,
        mediaName: "",
        displayOption: "fullscreen",
        duration: 10,
      });
      refreshMediaList();
    } catch (error) {
      console.error("Error uploading file:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const data = axiosError.response?.data as { message?: string };
        alert(data?.message || "Error uploading file");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const option = displayOptions[uploadFormData.displayOption as keyof typeof displayOptions] as DisplayOption;
    if (option) {
      setMediaDimensions({ width: option.width, height: option.height });
    } else {
      setMediaDimensions({ width: 0, height: 0 });
    }
  }, [uploadFormData.displayOption]);

  return (
    <div className="flex w-full flex-col space-y-10">
      <form onSubmit={handleSubmit} className="flex flex-col justify-center space-y-5">
        <UploadFile onChange={handleFileChange}>Upload Media</UploadFile>
        <TextField
          id="standard-basic"
          variant="standard"
          label="Media Name"
          name="mediaName"
          value={uploadFormData.mediaName}
          fullWidth
          onChange={handleInputChange}
        />
        <Grid container columnSpacing={3}>
          <Grid item xs={6}>
            <TextField
              id="standard-basic"
              variant="standard"
              label="Anzeigedauer in Sekunden"
              name="mediaDuration"
              value={uploadFormData.duration}
              fullWidth
              onChange={handleDurationChange}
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
                  value={uploadFormData.displayOption}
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

        {loading && <LinearProgress variant="determinate" value={uploadProgress} />}
        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? `Uploading (${uploadProgress}%)` : "Upload"}
        </Button>
      </form>

      {uploadFormData.file && (
        <div className="flex flex-col items-center">
          <h2>Preview:</h2>
          <MediaPreview file={uploadFormData.file} width={mediaDimensions.width} height={mediaDimensions.height} />
        </div>
      )}
    </div>
  );
}
