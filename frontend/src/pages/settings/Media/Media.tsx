import Divider from "@mui/material/Divider";

import MediaFullScreenIntervalForm from "./MediaFullScreenIntervalForm";
import MediaLibrary from "./MediaLibrary";

export default function Media() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1>Media Settings</h1>
      <div className="space-y-10">
        <Divider />

        <MediaFullScreenIntervalForm />

        <Divider />

        <div className="space-y-5">
          <h2>Media erstellen / bearbeiten</h2>
          <MediaLibrary />
        </div>
      </div>
    </div>
  );
}
