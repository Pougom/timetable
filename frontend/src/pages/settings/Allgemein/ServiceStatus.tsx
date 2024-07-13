import { Table, TableBody, TableHead, TableRow } from "@mui/material";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthProvider";
import {
  fetchAppDBStatus,
  fetchBackendStatus,
  fetchMailServerStatus,
  fetchSplanDBStatus,
} from "../../../services/ServiceStatus";
import { BackendStatus, DatabaseServiceStatus, MailServiceStatus } from "../../../types/ServiceStatus";
import StatusTableRow, { BoldTableCell } from "./StatusTableRow";

async function refreshStatus<T>(setStatus: React.Dispatch<React.SetStateAction<T>>, fetchStatus: () => Promise<T>) {
  const status = await fetchStatus();
  setStatus((prevStatus) => ({
    ...prevStatus,
    ...status,
  }));
}

const requestInterval = 5000;
const initStatus = { latency: -1, isRunning: false, lastChecked: new Date(0) };

export default function ServiceStatus() {
  const [backendStatus, setBackendStatus] = useState<BackendStatus>(initStatus);
  const [mailServerStatus, setMailServerStatus] = useState<MailServiceStatus>(initStatus);
  const [appDBStatus, setAppDBStatus] = useState<DatabaseServiceStatus>(initStatus);
  const [splanDBStatus, setSplanDBStatus] = useState<DatabaseServiceStatus>(initStatus);

  const { user } = useAuth();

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
    <Table aria-label="simple table" size="small">
      <TableHead>
        <TableRow>
          <BoldTableCell />
          <BoldTableCell>Service</BoldTableCell>
          <BoldTableCell>Ping</BoldTableCell>
          {user?.isadmin && (
            <>
              <BoldTableCell>Host</BoldTableCell>
              <BoldTableCell>Port</BoldTableCell>
            </>
          )}
          <BoldTableCell>User / mail</BoldTableCell>
          <BoldTableCell></BoldTableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <StatusTableRow name="Backend" status={backendStatus} />
        <StatusTableRow name="Mailserver" status={mailServerStatus} />
        <StatusTableRow name="App DB" status={appDBStatus} />
        <StatusTableRow name="SPLAN DB" status={splanDBStatus} />
      </TableBody>
    </Table>
  );
}
