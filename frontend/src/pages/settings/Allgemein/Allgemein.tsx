import { Divider } from "@mui/material";
import Location from "./Location";
import ServiceStatus from "./ServiceStatus";

export default function Allgemein() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1>Allgemeine Einstellungen</h1>

      <div className="space-y-10">
        <Divider />
        <div className="space-y-5">
          <h2>Service Status</h2>
          <div className="overflow-x-auto">
            <ServiceStatus />
          </div>
        </div>

        <Divider />
        <div className="space-y-5">
          <h2>Standard Standort</h2>
          <Location />
        </div>
      </div>
    </div>
  );
}
