import axios from "axios";
import { BaseSyntheticEvent, ChangeEvent, FormEvent, useEffect, useState } from "react";

import { Box, Button, FormControl, Grid, InputLabel, NativeSelect, TextField } from "@mui/material";

import UploadFile from "../input/UploadFile";
import MediaPreview from "./MediaPreview";
import displayOptions, { DisplayOption } from "./displayOptions";

interface MediaFormProps {
  mode: 'upload' | 'edit';
  file?: {
    id: number;
    mediaName?: string;
    displayOption?: string;
    duration?: number;
    fileName?: string;
    fileType?: string;
  };
}

export default function MediaForm({ mode, initialData }: MediaFormProps) {
  const [formState, setFormState] = useState({
    file: initialData?.file || null,
    mediaName: initialData?.mediaName || "",
    displayOption: initialData?.displayOption || "fullscreen",
    duration: initialData?.duration || 10
  });
  const [mediaDimensions, setMediaDimensions] = useState({ width: 0, height: 0 });

  function handleFileChange(e: BaseSyntheticEvent) {
    if (e.target?.files?.length > 0) {
      setFormState((prevState) => ({
        ...prevState,
        file: e.target.files[0],
      }));
    }
  }

  function handleDurationChange(e: BaseSyntheticEvent) {
      setFormState((prevState) => ({
        ...prevState,
        duration: e.target.value,
      }));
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
    const { file, mediaName, displayOption, duration } = formState;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("displayOption", displayOption);
    formData.append("mediaName", mediaName);
    formData.append("duration", duration.toString());

    const apiEndpoint = mode === "edit" ? `/api/media/${initialData?.id}` : "/api/media";
    const method = mode === "edit" ? "put" : "post";

    try {
      await axios({
        method: method,
        url: apiEndpoint,
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Media successfully handled!");
      window.location.reload();
    } catch (error) {
      console.error("Error handling media:", error);
      if (axios.isAxiosError(error)) {
        const data = error.response?.data as { message?: string };
        alert(data?.message || "Error handling media");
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
        <TextField
              id="standard-basic"
              variant="standard"
              label="Media Name"
              name="mediaName"
              value={formState.mediaName}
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
              value={formState.duration}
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
