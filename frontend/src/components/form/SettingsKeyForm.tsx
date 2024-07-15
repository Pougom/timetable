import { Button, TextField } from "@mui/material";
import axios from "axios";
import { BaseSyntheticEvent, useEffect, useState } from "react";

export default function SettingsKeyForm({
  settingsKey,
  label,
  validator,
}: {
  settingsKey: string;
  label?: string;
  validator?: (value: string) => boolean;
}) {
  const [value, setValue] = useState<string | number | undefined>();
  const [type, setType] = useState<React.HTMLInputTypeAttribute | undefined>();

  useEffect(() => {
    axios
      .get(`/api/settings/${settingsKey}`)
      .then((response) => {
        const { value, type } = response.data;
        setValue(value);
        setType(isValidType(type) ? type : "text");
      })
      .catch((error) => {
        console.error(error);
      });
  }, [settingsKey]);

  const isValidType = (type: string): type is React.HTMLInputTypeAttribute => {
    return ["text", "number", "password", "email", "url", "tel", "search"].includes(type);
  };

  async function handleSubmit(e: BaseSyntheticEvent) {
    e.preventDefault();
    try {
      const response = await axios.patch(`/api/settings/${settingsKey}`, {
        value: value,
      });
      alert(label || settingsKey + " erfolgreich angepasst: " + response.data?.message);
    } catch (error) {
      console.error(error);
      alert("Fehler beim Speichern");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full space-x-5">
      <TextField
        id={settingsKey}
        key={settingsKey}
        variant="standard"
        label={label}
        type={type || "text"}
        value={value || ""}
        disabled={value === undefined}
        fullWidth
        onChange={(e: BaseSyntheticEvent) => {
          const newValue = e.target.value;
          if (type === "number" && isNaN(Number(newValue))) {
            return;
          }
          if (validator && !validator(newValue)) {
            return;
          }
          setValue(newValue);
        }}
      />
      <Button type="submit" variant="contained" disabled={value === undefined}>
        Speichern
      </Button>
    </form>
  );
}
