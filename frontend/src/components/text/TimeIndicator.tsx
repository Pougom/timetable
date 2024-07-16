import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

export default function TimeIndicator() {
  const [currentTime, setCurrentTime]: [Date, Dispatch<SetStateAction<Date>>] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId); // Räumt den Timer auf, wenn die Komponente demounted wird
    };
  }, []);

  return (
    <Box display="flex" justifyContent="center" alignItems="center">
      <Typography
        sx={{
          fontSize: "2rem", // Schriftgröße anpassen
        }}
      >
        {currentTime.toLocaleTimeString()} - {currentTime.toLocaleDateString()}
      </Typography>
    </Box>
  );
}
