import { ButtonProps } from "@mui/material";
import axios, { AxiosError } from "axios";
import { useMedia } from "../../../context/MediaProvider";
import Media from "../../../types/Media";
import MediaForm, { MediaFormFormData } from "./MediaForm";

export default function MediaEditForm({ media }: { media: Media }) {
  const buttonProps = { children: <>Anpassen</> } as ButtonProps;
  const { refreshMediaList } = useMedia();

  async function handleSubmit(formData: MediaFormFormData) {
    const { mediaName, displayOption, duration } = formData;

    try {
      await axios.patch(
        `/api/media/${media.id}`,
        {
          name: mediaName,
          display_option: displayOption,
          duration: duration,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      alert("Media updated successfully!");
      refreshMediaList();
    } catch (error) {
      console.error("Error updating media:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const data = axiosError.response?.data as { message?: string };
        alert(data?.message || "Error updating media");
      }
    }
  }

  return <MediaForm media={media} buttonProps={buttonProps} onSubmit={handleSubmit} />;
}
