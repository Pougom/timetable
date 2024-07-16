import { Alert, AlertColor } from "@mui/material";
import Slide, { SlideProps } from "@mui/material/Slide";
import Snackbar, { SnackbarProps } from "@mui/material/Snackbar";
import * as React from "react";

export interface SlideSnackbarProps extends SnackbarProps {
  message: string;
  key: string;
  severity?: AlertColor | undefined;
  onClose?: (event?: React.SyntheticEvent | Event, reason?: string) => void;
}

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

export function SlideSnackbar({
  message,
  onClose,
  autoHideDuration = 5000,
  severity = "success",
  ...props
}: SlideSnackbarProps) {
  return (
    <Snackbar
      TransitionComponent={SlideTransition}
      autoHideDuration={autoHideDuration}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      {...props}
    >
      <Alert severity={severity} onClose={onClose} variant="filled" sx={{ width: "100%" }}>
        {message}
      </Alert>
    </Snackbar>
  );
}
