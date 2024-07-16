import { ButtonProps } from "@mui/material";
import axios, { AxiosError } from "axios";
import { useState } from "react";
import { useMedia } from "../../../context/MediaProvider";
import { useMessage } from "../../../context/MessageProvider";
import MediaForm, { MediaFormData } from "./MediaForm";

export default function UploadMediaForm() {
  const [uploadProgress, setUploadProgress] = useState(-1);

  const { refreshMediaList } = useMedia();
  const { showMessage } = useMessage();

  async function handleSubmit(e: MediaFormData): Promise<void | MediaFormData> {
    setUploadProgress(0);

    if (!e.file) {
      showMessage("Please select a file", "warning");
      return;
    }

    if (!e.name) {
      showMessage("Please enter a media name", "warning");
      return;
    }

    const formData = new FormData();
    formData.append("file", e.file);
    formData.append("displayOption", e.displayOption);
    formData.append("useGlobalDuration", e.useGlobalDuration.toString());
    formData.append("mediaName", e.name);
    formData.append("duration", e.duration.toString());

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
      setUploadProgress(100);
      showMessage("Media uploaded successfully!", "success");

      await refreshMediaList();
      return {
        name: "",
        displayOption: "fullscreen",
        duration: "10",
        useGlobalDuration: false,
      };
    } catch (error) {
      console.error("Error uploading file:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const data = axiosError.response?.data as { message?: string };
        showMessage(data?.message || "Error uploading file", "error");
      }
    } finally {
      setUploadProgress(-1);
    }
  }

  const buttonProps = {
    children: <>{uploadProgress !== -1 ? `Uploading (${uploadProgress}%)` : "Upload"}</>,
  } as ButtonProps;

  return <MediaForm onSubmit={handleSubmit} progress={uploadProgress} buttonProps={buttonProps} />;
}
