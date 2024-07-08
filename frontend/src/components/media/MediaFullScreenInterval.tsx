import { Button, TextField } from "@mui/material";
import axios from "axios";
import { BaseSyntheticEvent, useState } from "react";


export default function MediaFullScreenInterval() {
    const [formState, setFormState] = useState({
        interval: axios.get('/api/media/fullscreen-interval').then((res) => res.data),
      });

    function handleIntervalChange(e: BaseSyntheticEvent) {
        const interval =  e.target.value;
        setFormState(() => ({
          interval: interval,
        }));
        axios.post('/api/media/fullscreen-interval', interval);
    }

    return (
        <div className="space-y-5">
            <h2>Medien Vollbild Intervall</h2>
            <div className="flex w-1/2">
            <TextField
              id="standard-basic"
              variant="standard"
              label="Intervallzeit in Sekunden"
              name="interval"
              value={formState.interval}
              fullWidth
              onChange={handleIntervalChange}
            />
            </div>
            <div className="flex w-1/2">
             <Button type="submit" variant="contained">
          Intervall anpassen
        </Button>
            </div>
        </div>
    );
}