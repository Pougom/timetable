import { ButtonProps } from "@mui/material";
import axios, { AxiosError } from "axios";
import { useMedia } from "../../../context/MediaProvider";
import { useMessage } from "../../../context/MessageProvider";
import Media from "../../../types/Media";
import MediaForm, { MediaFormData } from "./MediaForm";

export default function MediaEditForm({ media, resetSelectedMedia }: { media: Media; resetSelectedMedia: () => void }) {
  const { refreshMediaList } = useMedia();
  const { showMessage } = useMessage();

  async function handleSubmit(e: MediaFormData): Promise<void | MediaFormData> {
    try {
      await axios.patch(
        `/api/media/${media.id}`,
        {
          name: e.name,
          display_option: e.displayOption,
          duration: e.duration.toString(),
          use_global_duration: e.useGlobalDuration.toString(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      showMessage("Media updated successfully!", "success");

      await refreshMediaList();
      resetSelectedMedia();
      return {
        name: "",
        displayOption: "fullscreen",
        duration: "10",
        useGlobalDuration: false,
      };
    } catch (error) {
      console.error("Error updating media:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const data = axiosError.response?.data as { message?: string };
        showMessage(data?.message || "Error updating media", "error");
      }
    }
  }

  const buttonProps = { children: <>Anpassen</> } as ButtonProps;

  return <MediaForm media={media} buttonProps={buttonProps} onSubmit={handleSubmit} />;
}
