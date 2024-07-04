import axios from "axios";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthProvider";
import { queryAppDBStatus, querySplanDBStatus } from "../../../services/Database";
import { queryMailServerStatus } from "../../../services/MailServer";
import { BackendStatus, DatabaseServiceStatus, MailServiceStatus } from "../../../types/ServiceStatus";
import StatusTable from "./StatusTable";

export default function Allgemein() {
  const requestInterval = 10000;

  const { user } = useAuth();

  const [backendStatus, setBackendStatus] = useState<BackendStatus>({
    available: false,
    latency: null,
  });

  const [mailServerStatus, setMailServerStatus] = useState<MailServiceStatus>({
    available: false,
    latency: null,
    mailAddress: null,
    port: null,
    host: null,
    user: null,
  });

  const [appDBStatus, setAppDBStatus] = useState<DatabaseServiceStatus>({
    available: false,
    latency: null,
    name: null,
    port: null,
    host: null,
    user: null,
  });

  const [splanDBStatus, setSplanDBStatus] = useState<DatabaseServiceStatus>({
    available: false,
    latency: null,
    name: null,
    port: null,
    host: null,
    user: null,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      refreshBackendStatus(setBackendStatus);
    }, requestInterval);
    refreshBackendStatus(setBackendStatus);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      refreshMailServerStatus(setMailServerStatus);
    }, requestInterval);
    refreshMailServerStatus(setMailServerStatus);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      refreshAppDBStatus(setAppDBStatus);
    }, requestInterval);
    refreshAppDBStatus(setAppDBStatus);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      refreshSplanDBStatus(setSplanDBStatus);
    }, requestInterval);
    refreshSplanDBStatus(setSplanDBStatus);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <h1 className="mx-auto text-2xl">Allgemeine Einstellungen</h1>
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <div className="w-fit min-w-64">
          <h2>Backend</h2>
          <StatusTable status={backendStatus} user={user} />
        </div>
        <div className="w-fit min-w-64">
          <h2>Mailserver</h2>
          <StatusTable status={mailServerStatus} user={user} />
        </div>
        <div className="w-fit min-w-64">
          <h2>App DB</h2>
          <StatusTable status={appDBStatus} user={user} />
        </div>
        <div className="w-fit min-w-64">
          <h2>Splan DB</h2>
          <StatusTable status={splanDBStatus} user={user} />
        </div>
      </div>
    </>
  );
}
function refreshMailServerStatus(setMailServerStatus: React.Dispatch<React.SetStateAction<MailServiceStatus>>) {
  queryMailServerStatus().then((mailServerStatus) => {
    if (mailServerStatus) {
      setMailServerStatus(mailServerStatus);
    } else {
      setMailServerStatus((prevStatus) => ({
        ...prevStatus,
        latency: -1,
      }));
    }
  });
}

function refreshAppDBStatus(setAppDBStatus: React.Dispatch<React.SetStateAction<DatabaseServiceStatus>>) {
  queryAppDBStatus().then((appDBStatus) => {
    if (appDBStatus) {
      setAppDBStatus(appDBStatus);
    } else {
      setAppDBStatus((prevStatus) => ({
        ...prevStatus,
        latency: -1,
      }));
    }
  });
}

function refreshSplanDBStatus(setSplanDBStatus: React.Dispatch<React.SetStateAction<DatabaseServiceStatus>>) {
  querySplanDBStatus().then((splanDBStatus) => {
    if (splanDBStatus) {
      setSplanDBStatus(splanDBStatus);
    } else {
      setSplanDBStatus((prevStatus) => ({
        ...prevStatus,
        latency: -1,
      }));
    }
  });
}

async function refreshBackendStatus(setBackendStatus: React.Dispatch<React.SetStateAction<BackendStatus>>) {
  const timestamp = new Date().valueOf();
  const response = await axios.get("/api/ping");
  if (response.data.message === "pong") {
    setBackendStatus({
      available: true,
      latency: new Date().valueOf() - timestamp,
    });
  } else {
    setBackendStatus({
      available: false,
      latency: -1,
    });
  }
}
