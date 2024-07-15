import { Button, TextField } from "@mui/material";
import { BaseSyntheticEvent, useEffect, useState } from "react";
import { useSettings } from "../../context/SettingsProvider";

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

  const { getSetting, updateSetting } = useSettings();

  useEffect(() => {
    const setting = getSetting(settingsKey);
    if (setting) {
      setValue(setting.value);
      setType(setting.type as React.HTMLInputTypeAttribute);
    }
  }, [settingsKey]);

  async function handleSubmit(e: BaseSyntheticEvent) {
    e.preventDefault();

    updateSetting(settingsKey, value as string);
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
          if(newValue !== "") {
            if (type === "number" && isNaN(Number(newValue))) {
              return;
            }
            if (validator && !validator(newValue)) {
              return;
            }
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
