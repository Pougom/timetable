import { createContext, ReactNode, useContext, useEffect, useReducer, useState } from "react";
import LoadingPage from "../pages/LoadingPage";
import { fetchSettings, updateSettingByKey } from "../services/settings";
import Setting from "../types/Setting";

interface SettingsContextType {
  settingsList: Setting[];
  getSetting: (key: string) => Setting | undefined;
  refreshSettingsList: () => Promise<void>;
  updateSetting: (key: string, value: string, type?: string, description?: string) => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType>({
  settingsList: [],
  getSetting: () => undefined,
  refreshSettingsList: async () => {},
  updateSetting: async () => {},
});

export const useSettings = () => useContext(SettingsContext);

type SettingsReducerAction = { type: "SET"; payload: Setting[] } | { type: "UPDATE"; payload: Setting };

type SettingsReducerState = Setting[];

function settingsReducer(state: SettingsReducerState, action: SettingsReducerAction): SettingsReducerState {
  switch (action.type) {
    case "SET":
      return action.payload;
    case "UPDATE":
      return state.map((s) => (s.key === action.payload.key ? action.payload : s));
    default:
      return state;
  }
}

export default function SettingsProvider({ children }: { children: ReactNode }) {
  const [settingsList, dispatch] = useReducer(settingsReducer, []);
  const [loading, setLoading] = useState(true);

  function getSetting(key: string): Setting | undefined {
    return settingsList.find((setting) => setting.key === key);
  }

  async function refreshSettingsList() {
    console.debug(`Fetching settings list ${new Date().valueOf()}ms ...`);
    try {
      const newSettingsList = await fetchSettings();
      dispatch({ type: "SET", payload: newSettingsList });
    } catch (error) {
      console.error("Error fetching settings list:", error);
    }
  }

  async function updateSetting(key: string, value: string, type?: string, description?: string) {
    console.debug(`Updating setting ${key}...`);
    try {
      const updatedSetting = await updateSettingByKey(key, value, type, description);
      dispatch({ type: "UPDATE", payload: updatedSetting });
    } catch (error) {
      console.error(`Error updating setting ${key}:`, error);
    }
  }

  useEffect(() => {
    refreshSettingsList().finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    console.debug("Starting interval for settings list refresh");
    const interval = setInterval(refreshSettingsList, 1000 * 60); // 1 minute
    return () => clearInterval(interval);
  }, [settingsList]);

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <SettingsContext.Provider
      value={{
        settingsList,
        getSetting,
        refreshSettingsList,
        updateSetting,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
