import { AlertColor } from "@mui/material";
import { createContext, ReactNode, useCallback, useContext, useState } from "react";
import { SlideSnackbar } from "../components/text/Snackbar";

interface MessageContextProps {
  showMessage: (message: string, severity?: AlertColor, autoHideDuration?: number) => void;
}

const MessageContext = createContext<MessageContextProps>({
  showMessage: (message) => {
    message;
  },
});

export const useMessage = () => useContext(MessageContext);

export default function MessageProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState<AlertColor>("success");
  const [autoHideDuration, setAutoHideDuration] = useState(5000);

  const showMessage = useCallback((msg: string, severity: AlertColor = "success", duration: number = 5000) => {
    setMessage(msg);
    setSeverity(severity);
    setAutoHideDuration(duration);
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <MessageContext.Provider value={{ showMessage }}>
      {children}
      <SlideSnackbar
        open={open}
        message={message}
        severity={severity}
        autoHideDuration={autoHideDuration}
        onClose={handleClose}
        key={message}
      />
    </MessageContext.Provider>
  );
}
