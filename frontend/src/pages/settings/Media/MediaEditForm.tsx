import { ButtonProps } from "@mui/material";
import axios, { AxiosError } from "axios";
import { useMedia } from "../../../context/MediaProvider";
import Media from "../../../types/Media";
import MediaForm, { MediaFormData } from "./MediaForm";

export default function MediaEditForm({ media, resetSelectedMedia }: { media: Media; resetSelectedMedia: () => void }) {
  const { refreshMediaList } = useMedia();

  async function handleSubmit(e: MediaFormData): Promise<void | MediaFormData> {
    try {
      await axios.patch(
        `/api/media/${media.id}`,
        {
          name: e.name,
          display_option: e.displayOption,
          duration: e.duration,
          use_global_duration: e.useGlobalDuration,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      alert("Media updated successfully!");
      refreshMediaList();
      resetSelectedMedia();
      return {
        name: "",
        displayOption: "fullscreen",
        duration: "10",
        useGlobalDuration: false,
        useVideoLength: false,
      };
    } catch (error) {
      console.error("Error updating media:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const data = axiosError.response?.data as { message?: string };
        alert(data?.message || "Error updating media");
      }
    }
  }

  const buttonProps = { children: <>Anpassen</> } as ButtonProps;

  return <MediaForm media={media} buttonProps={buttonProps} onSubmit={handleSubmit} />;
}
