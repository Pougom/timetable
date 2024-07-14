import { Button, TextField } from "@mui/material";
import axios from "axios";
import { BaseSyntheticEvent, useEffect, useState } from "react";

export default function MediaFullScreenIntervalForm() {
  const [interval, setInterval] = useState(-1);

  useEffect(() => {
    try {
      axios.get("/api/setting/fullscreen_interval").then((response) => {
        setInterval(response.data.value);
      });
    } catch (error) {
      console.error(error);
    }
  }, []);

  async function handleSubmit(e: BaseSyntheticEvent) {
    e.preventDefault();
    try {
      const response = await axios.patch("/api/setting/fullscreen_interval", {
        value: interval,
      });
      alert("Intervall erfolgreich angepasst: " + response.data);
    } catch (error) {
      console.error(error);
      alert("Fehler beim Speichern");
    }
  }

  return (
    <div className="flex w-full flex-col space-y-5">
      <h2>Medien Vollbild Intervall</h2>
      <form onSubmit={handleSubmit} className="flex w-full space-x-5">
        <TextField
          id="fullscreen_interval"
          variant="standard"
          label="Intervallzeit in Sekunden"
          name="interval"
          type="number"
          value={interval}
          disabled={interval === -1}
          fullWidth
          onChange={(e: BaseSyntheticEvent) => {
            const interval = Number(e.target.value);
            if (interval >= 0) {
              setInterval(interval);
            }
          }}
        />
        <Button type="submit" variant="contained" disabled={interval === -1}>
          Speichern
        </Button>
      </form>
    </div>
  );
}
