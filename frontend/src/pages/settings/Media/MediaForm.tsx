import {
  Box,
  Button,
  ButtonProps,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  LinearProgress,
  NativeSelect,
  TextField,
} from "@mui/material";
import { BaseSyntheticEvent, ChangeEvent, FormEvent, useEffect, useState } from "react";
import UploadFile from "../../../components/input/UploadFile";
import MediaPreview from "../../../components/media/MediaPreview";
import displayOptions from "../../../config/displayOptions";
import { useSettings } from "../../../context/SettingsProvider";
import DisplayOption from "../../../types/DisplayOption";
import Media from "../../../types/Media";

export interface MediaFormData {
  file?: File;
  name: string;
  displayOption: string;
  duration: string;
  useCustomDuration: boolean;
  useVideoLength: boolean;
}

export interface MediaFormProps {
  media?: Media;
  buttonProps: ButtonProps;
  onSubmit?: (formData: MediaFormData) => Promise<void | MediaFormData>;
  /**
   * The value of the progress indicator for the determinate and buffer variants.
   * Value between 0 and 100.
   */
  progress?: number;
}

export default function MediaForm({ media, buttonProps, onSubmit, progress }: MediaFormProps) {
  const { getSetting } = useSettings();

  const [uploadFormData, setUploadFormData] = useState<MediaFormData>({
    file: media?.file,
    name: media?.name || "",
    displayOption: media?.display_option || "fullscreen",
    useCustomDuration: !media?.use_global_duration || false,
    useVideoLength: false,
    duration: media?.duration.toString() || getSetting("global_media_duration")?.value || "10",
  });
  const [mediaDimensions, setMediaDimensions] = useState({ width: 0, height: 0 });
  const [loading, setLoading] = useState(false);

  function handleFileChange(e: BaseSyntheticEvent) {
    if (e.target?.files?.length > 0) {
      setUploadFormData((prevState) => ({
        ...prevState,
        file: e.target.files[0],
      }));
    }
  }

  function getVideoDuration(file: File): Promise<number> {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.preload = "metadata";

      video.onloadedmetadata = function () {
        window.URL.revokeObjectURL(video.src);
        resolve(video.duration);
      };

      video.onerror = function () {
        reject(new Error("Failed to load video metadata"));
      };

      video.src = URL.createObjectURL(file);
    });
  }

  function handleVideoLengthCheckbox() {
    if (
      (media?.file?.type.startsWith("video") || uploadFormData.file?.type.startsWith("video")) &&
      !uploadFormData.useVideoLength
    ) {
      getVideoDuration(media?.file ? media.file : uploadFormData.file || new File([], "empty"))
        .then((duration: number) => {
          setUploadFormData((currentData) => ({
            ...currentData,
            duration: Math.floor(duration).toString(),
            useVideoLength: !uploadFormData.useVideoLength,
          }));
        })
        .catch((error) => {
          console.error("Error getting video duration:", error);
        });
    } else {
      if (uploadFormData.useCustomDuration) {
        setUploadFormData((currentData) => ({
          ...currentData,
          useVideoLength: !uploadFormData.useVideoLength,
        }));
      } else {
        setUploadFormData((currentData) => ({
          ...currentData,
          duration: getSetting("global_media_duration")?.value || "10",
          useVideoLength: !uploadFormData.useVideoLength,
        }));
      }
    }
  }

  function handleCustomDurationCheckbox() {
    if (uploadFormData.useCustomDuration) {
      setUploadFormData((currentData) => ({
        ...currentData,
        duration: getSetting("global_media_duration")?.value || "10",
        useCustomDuration: !uploadFormData.useCustomDuration,
        useVideoLength: false,
      }));
    } else {
      setUploadFormData((currentData) => ({
        ...currentData,
        useCustomDuration: !uploadFormData.useCustomDuration,
      }));
    }
  }

  function handleDurationChange(e: BaseSyntheticEvent) {
    const duration = e.target.value;
    if (e.target.value !== "" && (isNaN(duration) || duration < 0)) {
      return;
    }
    if (!isNaN(Number(duration))) {
      setUploadFormData((prevState) => ({
        ...prevState,
        duration: duration,
      }));
    }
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

  useEffect(() => {
    const option = displayOptions[uploadFormData.displayOption as keyof typeof displayOptions] as DisplayOption;
    if (option) {
      setMediaDimensions({ width: option.width, height: option.height });
    } else {
      setMediaDimensions({ width: 0, height: 0 });
    }
  }, [uploadFormData.displayOption]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (onSubmit) {
      setLoading(true);
      const res = await onSubmit(uploadFormData);
      if (res) {
        setUploadFormData(res);
      }
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full flex-col space-y-10">
      <form onSubmit={handleSubmit} className="flex flex-col justify-center space-y-5">
        {media === undefined && <UploadFile onChange={handleFileChange}>Upload Media</UploadFile>}
        <TextField
          id="standard-basic"
          variant="standard"
          label="Media Name"
          name="name"
          value={uploadFormData.name}
          onChange={handleInputChange}
          fullWidth
        />
        <Grid container columnSpacing={3}>
          <Grid item xs={6}>
            <div className="flex space-x-2">
              <FormControlLabel
                control={
                  <Checkbox checked={uploadFormData.useCustomDuration} onChange={handleCustomDurationCheckbox} />
                }
                label="Custom Duration"
              />
              {media?.file?.type.startsWith("video") || uploadFormData.file?.type?.startsWith("video") ? (
                <FormControlLabel
                  control={
                    <Checkbox
                      disabled={!uploadFormData.useCustomDuration}
                      checked={uploadFormData.useVideoLength}
                      onChange={handleVideoLengthCheckbox}
                    />
                  }
                  label="Use Video Length"
                />
              ) : (
                <></>
              )}
              <TextField
                id="standard-basic"
                variant="standard"
                label="Anzeigedauer in Sekunden"
                type="number"
                name="mediaDuration"
                value={uploadFormData.duration}
                fullWidth
                onChange={handleDurationChange}
                disabled={!uploadFormData.useCustomDuration}
              />
            </div>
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

        {loading && progress && <LinearProgress variant="determinate" value={progress} />}
        <Button type="submit" variant="contained" disabled={loading} {...buttonProps} />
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
