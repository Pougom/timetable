import {
  Box,
  Button,
  ButtonProps,
  Checkbox,
  FormControl,
  Grid,
  InputLabel,
  LinearProgress,
  NativeSelect,
  TextField,
} from "@mui/material";
import { BaseSyntheticEvent, ChangeEvent, FormEvent, useEffect, useState } from "react";
import MediaPreview from "../../../components/media/MediaPreview";
import displayOptions from "../../../config/displayOptions";
import DisplayOption from "../../../types/DisplayOption";
import Media from "../../../types/Media";

export interface MediaFormFormData {
  file?: File;
  mediaName: string;
  displayOption: string;
  duration: number;
}

export interface MediaFormProps {
  media?: Media;
  buttonProps: ButtonProps;
  onSubmit?: (formData: MediaFormFormData) => Promise<void>;
  /**
   * The value of the progress indicator for the determinate and buffer variants.
   * Value between 0 and 100.
   */
  progress?: number;
}

export default function MediaForm({ media, buttonProps, onSubmit, progress }: MediaFormProps) {
  const [uploadFormData, setUploadFormData] = useState<MediaFormFormData>({
    file: media?.file,
    mediaName: media?.name || "",
    displayOption: media?.display_option || "fullscreen",
    duration: media?.duration || 10,
  });
  const [mediaDimensions, setMediaDimensions] = useState({ width: 0, height: 0 });
  const [useDuration, setUseDefaultDuration] = useState(true);
  const [loading, setLoading] = useState(false);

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
      await onSubmit(uploadFormData);
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full flex-col space-y-10">
      <form onSubmit={handleSubmit} className="flex flex-col justify-center space-y-5">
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
            <div className="flex space-x-2">
              <Checkbox checked={useDuration} onChange={() => setUseDefaultDuration(!useDuration)} />
              <TextField
                id="standard-basic"
                variant="standard"
                label="Anzeigedauer in Sekunden"
                type="number"
                name="mediaDuration"
                value={uploadFormData.duration}
                fullWidth
                onChange={handleDurationChange}
                disabled={!useDuration}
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
