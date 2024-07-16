import Divider from "@mui/material/Divider";

import SettingsKeyForm from "../../../components/form/SettingsKeyForm";
import MediaLibrary from "./MediaLibrary";

export default function Media() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1>Media Settings</h1>
      <div className="space-y-10">
        <Divider />

        <div className="space-y-5">
          <h2>Globale Standardwerte</h2>
          <SettingsKeyForm
            settingsKey="fullscreen_interval"
            label="Vollbild Intervall"
            validator={(value) => {
              const number = parseInt(value);
              return !isNaN(number) && number >= 0;
            }}
          />
          <SettingsKeyForm
            settingsKey="global_media_duration"
            label="Globale Medien Anzeigedauer"
            validator={(value) => {
              const number = parseInt(value);
              return !isNaN(number) && number >= 0;
            }}
          />
        </div>

        <Divider />

        <div className="space-y-5">
          <h2>Media erstellen / bearbeiten</h2>
          <MediaLibrary />
        </div>
      </div>
    </div>
  );
}
