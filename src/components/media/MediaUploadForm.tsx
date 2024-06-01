import { useState, BaseSyntheticEvent, FormEvent, ChangeEvent, useEffect } from "react";
import axios from "axios";

import { Button, TextField, NativeSelect, FormControl, InputLabel, Box } from "@mui/material";

import UploadFile from "../input/UploadFile";
import MediaPreview from "./MediaPreview";
import displayOptions, { DisplayOption } from "./displayOptions";
import { AxiosError } from "axios";

export default function UploadMediaForm() {
  const [file, setFile] = useState<File | null>(null);
  const [mediaName, setMediaName] = useState("");
  const [displayOption, setDisplayOption] = useState("fullscreen");
  const [mediaWidth, setMediaWidth] = useState(0);
  const [mediaHeight, setMediaHeight] = useState(0);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) return;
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
      setFile(null);
      setDisplayOption("fullscreen");
      window.location.reload();
    } catch (error) {
      console.error("Error uploading file:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const data = axiosError.response?.data as { message?: string };
        alert(data?.message || "Error uploading file");
      }
    }
  };

  useEffect(() => {
    const option = displayOptions[displayOption as keyof typeof displayOptions] as DisplayOption;

    if (option) {
      setMediaWidth(option.width);
      setMediaHeight(option.height);
    } else {
      setMediaWidth(0);
      setMediaHeight(0);
    }
  }, [displayOption]);

  return (
    <div className="space-y-10 w-full flex flex-col">
      <form onSubmit={handleSubmit} className="flex flex-col space-y-5 justify-center">
        <UploadFile
          onChange={(e: BaseSyntheticEvent) => {
            if (e.target?.files?.length > 0) {
              setFile(e.target.files[0]);
            }
          }}
        >
          Upload Media
        </UploadFile>

        <div className="flex space-x-5">
          <TextField
            id="standard-basic"
            variant="standard"
            label="Media Name"
            value={mediaName}
            fullWidth
            onChange={(event: ChangeEvent<HTMLInputElement>) => {
              setMediaName(event.target.value);
            }}
          />

          <Box sx={{ minWidth: 160 }}>
            <FormControl fullWidth>
              <InputLabel variant="standard" htmlFor="uncontrolled-native">
                Anzeige Option
              </InputLabel>
              <NativeSelect
                inputProps={{
                  name: "displayOption",
                  id: "uncontrolled-native",
                }}
                value={displayOption}
                onChange={(e) => setDisplayOption(e.target.value)}
              >
                {Object.values(displayOptions).map((option: DisplayOption) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </NativeSelect>
            </FormControl>
          </Box>
        </div>

        <Button type="submit" variant="contained">
          Upload
        </Button>
      </form>

      {file && (
        <div className="flex flex-col items-center">
          <h2>Preview:</h2>
          <MediaPreview file={file} width={mediaWidth} height={mediaHeight} />
        </div>
      )}
    </div>
  );
}
