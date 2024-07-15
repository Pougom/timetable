import { AlertColor, CircularProgress, NativeSelect } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { SlideSnackbar } from "../../../components/text/Snackbar";
import CampusLocation from "../../../types/Location";
import Settings from "../../../types/Settings";

export default function Location() {
  const [locations, setLocations] = useState<CampusLocation[]>([]);
  const [location, setLocation] = useState<number | null>(null);

  const [message, setMessage] = useState<string | undefined>(undefined);
  const [severity, setSeverity] = useState<AlertColor | undefined>(undefined);

  async function updateLocation(location: number) {
    try {
      await axios.patch("/api/settings/location_id", {
        value: location,
      });
    } catch (error) {
      console.error(error);
      setMessage("Fehler beim Speichern");
      setSeverity("error");
    }
  }

  useEffect(() => {
    axios
      .get("/api/settings/location_id")
      .then((response) => {
        setLocation(Number((response.data as Settings)?.value));
      })
      .catch((error) => {
        console.error(error);
        setLocation(-1);
      });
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
        <option value={-1}></option>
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
