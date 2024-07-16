import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { useState } from "react";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export default function UploadFile({
  onChange: propsOnChange,
  children,
}: {
  onChange?: React.FormEventHandler<HTMLLabelElement> | undefined;
  children: React.ReactNode;
}) {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    // Extrahieren der Datei aus der Event-Target-Dateienliste
    const file = event.target.files && event.target.files[0];
    if (file) {
      setFileName(file.name); // Aktualisieren des State mit dem neuen Dateinamen
    }

    // Auslösen des onChange-Callbacks, wenn vorhanden
    // if (propsOnChange) {
    //   propsOnChange(event);
    // }
  };

  return (
    <>
      <Button
        component="label"
        role={undefined}
        variant="contained"
        tabIndex={-1}
        startIcon={<CloudUploadIcon />}
        onChange={propsOnChange}
      >
        {children}
        {/* Verwendung des neuen onChange-Handlers */}
        <VisuallyHiddenInput type="file" onChange={handleFileChange} />
      </Button>
      {fileName && (
        <div className="m-0 block p-0">
          <span>Ausgewählte Datei: {fileName}</span>
        </div>
      )}
    </>
  );
}
