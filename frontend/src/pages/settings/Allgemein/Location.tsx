import { AlertColor, CircularProgress, NativeSelect } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { SlideSnackbar } from "../../../components/text/Snackbar";
import { useSettings } from "../../../context/SettingsProvider";
import CampusLocation from "../../../types/Location";

export default function Location() {
  const [locations, setLocations] = useState<CampusLocation[]>([]);
  const [location, setLocation] = useState<number | null>(null);

  const [message, setMessage] = useState<string | undefined>(undefined);
  const [severity, setSeverity] = useState<AlertColor | undefined>(undefined);

  const { getSetting, updateSetting } = useSettings();

  async function updateLocation(location: number) {
    updateSetting("location_id", location.toString());
    setSeverity("success");
    setMessage("Standort erfolgreich aktualisiert.");
  }

  useEffect(() => {
    const setting = getSetting("location_id");
    if (setting) {
      setLocation(parseInt(setting.value));
    }
  }, []);

  useEffect(() => {
    axios
      .get("/api/location")
      .then((response) => {
        if ((response.data as CampusLocation[]).map !== undefined) {
          setLocations(response.data);
        }
      })
      .catch((error) => {
        console.error(error);
        setLocations([]);
      });
  }, []);

  if (!location || locations.length === 0) {
    return <CircularProgress color="secondary" />;
  }

  return (
    <>
      {message && (
        <SlideSnackbar
          key="locationMessage"
          open={message !== undefined}
          message={message}
          severity={severity}
          onClose={() => setMessage(undefined)}
        />
      )}
      <NativeSelect
        inputProps={{
          name: "displayOption",
          id: "displayOption",
        }}
        value={location}
        onChange={(event) => {
          const newLocation = parseInt(event.target.value);
          setLocation(newLocation === -1 ? location : newLocation);
          updateLocation(newLocation);
        }}
      >
        {locations.map((loc) =>
          loc.archived === false && loc.parent_location_id === null ? (
            <option key={loc.id} value={loc.id}>
              {loc.name}
            </option>
          ) : null,
        )}
      </NativeSelect>
    </>
  );
}
