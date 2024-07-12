import { useEffect, useState } from "react";
import {
  fetchAppDBStatus,
  fetchBackendStatus,
  fetchMailServerStatus,
  fetchSplanDBStatus,
} from "../../../services/ServiceStatus";
import { BackendStatus, DatabaseServiceStatus, MailServiceStatus } from "../../../types/ServiceStatus";
import StatusTable from "./StatusTable";

async function refreshStatus<T>(setStatus: React.Dispatch<React.SetStateAction<T>>, fetchStatus: () => Promise<T>) {
  const status = await fetchStatus();
  setStatus((prevStatus) => ({
    ...prevStatus,
    ...status,
  }));
}

const requestInterval = 10000;
const initStatus = { latency: -1 };

export default function ServiceStatus() {
  const [backendStatus, setBackendStatus] = useState<BackendStatus>(initStatus);
  const [mailServerStatus, setMailServerStatus] = useState<MailServiceStatus>(initStatus);
  const [appDBStatus, setAppDBStatus] = useState<DatabaseServiceStatus>(initStatus);
  const [splanDBStatus, setSplanDBStatus] = useState<DatabaseServiceStatus>(initStatus);

  async function refreshAll() {
    await refreshStatus(setBackendStatus, fetchBackendStatus);
    await refreshStatus(setAppDBStatus, fetchAppDBStatus);
    await refreshStatus(setSplanDBStatus, fetchSplanDBStatus);
    await refreshStatus(setMailServerStatus, fetchMailServerStatus);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      refreshAll();
    }, requestInterval);
    refreshAll();

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <div className="w-fit min-w-64">
        <h2>Backend</h2>
        <StatusTable status={backendStatus} />
      </div>
      <div className="w-fit min-w-64">
        <h2>Mailserver</h2>
        <StatusTable status={mailServerStatus} />
      </div>
      <div className="w-fit min-w-64">
        <h2>App DB</h2>
        <StatusTable status={appDBStatus} />
      </div>
      <div className="w-fit min-w-64">
        <h2>Splan DB</h2>
        <StatusTable status={splanDBStatus} />
      </div>
    </div>
  );
}
