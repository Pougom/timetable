import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import axios from "axios";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthProvider";
import { queryAppDBStatus, querySplanDBStatus } from "../../services/Database";
import { queryMailServerStatus } from "../../services/MailServer";
import { DatabaseServiceStatus, MailServiceStatus } from "../../types/ServiceStatus";

export default function Allgemein() {
  const requestInterval = 10000;
  const [latency, setLatency] = useState(-1);

  const { user } = useAuth();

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
      refreshBackendStatus(setLatency);
    }, requestInterval);
    refreshBackendStatus(setLatency);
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
      <div className="w-full lg:flex">
        <div className="p-5 lg:w-1/3">
          <h2>Backend</h2>
          <Table sx={{ minWidth: 180 }} aria-label="simple table">
            <TableBody>
              <TableRow>
                <TableCell>Available</TableCell>
                <TableCell
                  className={"w-2/3 rounded-xl " + (latency !== -1 ? "bg-green-600" : "bg-red-600")}
                ></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Ping</TableCell>
                <TableCell>{latency}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <h2>Mailserver</h2>
          <Table sx={{ minWidth: 180 }} aria-label="simple table">
            <TableBody>
              <TableRow>
                <TableCell>Available</TableCell>
                <TableCell
                  className={"w-2/3 rounded-xl " + (mailServerStatus.available ? "bg-green-600" : "bg-red-600")}
                ></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Ping</TableCell>
                <TableCell>{mailServerStatus.latency}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Address</TableCell>
                <TableCell>{mailServerStatus.mailAddress}</TableCell>
              </TableRow>
              {user?.isadmin && (
                <>
                  <TableRow>
                    <TableCell>Host</TableCell>
                    <TableCell>{mailServerStatus.host}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Port</TableCell>
                    <TableCell>{mailServerStatus.port}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>User</TableCell>
                    <TableCell>{mailServerStatus.user}</TableCell>
                  </TableRow>
                </>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="p-5 lg:w-1/3">
          <h2>App Datenbank</h2>
          <Table sx={{ minWidth: 180 }} aria-label="simple table">
            <TableBody>
              <TableRow>
                <TableCell>Available</TableCell>
                <TableCell
                  className={"w-2/3 rounded-xl " + (appDBStatus.available ? "bg-green-600" : "bg-red-600")}
                ></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Ping</TableCell>
                <TableCell>{appDBStatus.latency}</TableCell>
              </TableRow>
              {user?.isadmin && (
                <>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>{appDBStatus.name}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Host</TableCell>
                    <TableCell>{appDBStatus.host}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Port</TableCell>
                    <TableCell>{appDBStatus.port}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>User</TableCell>
                    <TableCell>{appDBStatus.user}</TableCell>
                  </TableRow>
                </>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="p-5 lg:w-1/3">
          <h2>Splan Datenbank</h2>
          <Table sx={{ minWidth: 180 }} aria-label="simple table">
            <TableBody>
              <TableRow>
                <TableCell>Available</TableCell>
                <TableCell
                  className={"w-2/3 rounded-xl " + (splanDBStatus.available ? "bg-green-600" : "bg-red-600")}
                ></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Ping</TableCell>
                <TableCell>{splanDBStatus.latency}</TableCell>
              </TableRow>
              {user?.isadmin && (
                <>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>{splanDBStatus.name}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Host</TableCell>
                    <TableCell>{splanDBStatus.host}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Port</TableCell>
                    <TableCell>{splanDBStatus.port}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>User</TableCell>
                    <TableCell>{splanDBStatus.user}</TableCell>
                  </TableRow>
                </>
              )}
            </TableBody>
          </Table>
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

function refreshBackendStatus(setLatency: React.Dispatch<React.SetStateAction<number>>) {
  const timestamp = new Date().valueOf();
  axios
    .get("/api/ping")
    .then(() => {
      // handle success
      setLatency(new Date().valueOf() - timestamp);
    })
    .catch(function (error) {
      // handle error
      setLatency(-1);
      console.debug(error);
    });
}
