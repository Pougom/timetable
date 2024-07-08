import Divider from "@mui/material/Divider";

import MediaFullScreenInterval from "../../components/media/MediaFullScreenInterval";
import MediaLibrary from "../../components/media/MediaLibrary";
import UploadMediaForm from "../../components/media/MediaUploadForm";

export default function Media() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1>Media Settings</h1>
      <div className="space-y-10">
        <Divider />

        <MediaFullScreenInterval />

        <div className="space-y-5">
          <h2>Media Upload</h2>
          <UploadMediaForm />
        </div>

        <Divider />

        <div className="space-y-5">
          <h2>Media Library</h2>
          <MediaLibrary />
        </div>
      </div>
    </div>
  );
}
