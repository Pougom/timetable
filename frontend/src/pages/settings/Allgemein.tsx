import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import { useEffect, useState } from "react";
import { BackendLatency } from "../../components/text/Latency";
import { queryAppDBStatus, querySplanDBStatus } from "../../services/Database";
import { queryMailServerStatus } from "../../services/MailServer";
import { DatabaseServiceStatus, MailServiceStatus } from "../../types/ServiceStatus";

export default function Allgemein() {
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
      refreshMailServerStatus(setMailServerStatus);
    }, 10000);
    refreshMailServerStatus(setMailServerStatus);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      refreshAppDBStatus(setAppDBStatus);
    }, 10000);
    refreshAppDBStatus(setAppDBStatus);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      refreshSplanDBStatus(setSplanDBStatus);
    }, 10000);
    refreshSplanDBStatus(setSplanDBStatus);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <h1 className="mx-auto text-2xl">Allgemeine Einstellungen</h1>
      <div className="w-1/3">
        <h2>Backend</h2>
        <Table sx={{ minWidth: 180 }} aria-label="simple table">
          <TableBody>
            <TableRow>
              <TableCell>Ping</TableCell>
              <TableCell>
                <BackendLatency />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <h2>Mailserver</h2>
        <Table sx={{ minWidth: 180 }} aria-label="simple table">
          <TableBody>
            <TableRow>
              <TableCell>Available</TableCell>
              <TableCell
                className={"rounded-xl " + (mailServerStatus.available ? "bg-green-600" : "bg-red-600")}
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
          </TableBody>
        </Table>
        <h1>Datenbanken</h1>
        <h2>App Datenbank</h2>
        <Table sx={{ minWidth: 180 }} aria-label="simple table">
          <TableBody>
            <TableRow>
              <TableCell>Available</TableCell>
              <TableCell
                className={"rounded-xl " + (appDBStatus.available ? "bg-green-600" : "bg-red-600")}
              ></TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Ping</TableCell>
              <TableCell>{appDBStatus.latency}</TableCell>
            </TableRow>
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
          </TableBody>
        </Table>
        <h2>Splan Datenbank</h2>
        <Table sx={{ minWidth: 180 }} aria-label="simple table">
          <TableBody>
            <TableRow>
              <TableCell>Available</TableCell>
              <TableCell
                className={"rounded-xl " + (splanDBStatus.available ? "bg-green-600" : "bg-red-600")}
              ></TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Ping</TableCell>
              <TableCell>{splanDBStatus.latency}</TableCell>
            </TableRow>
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
          </TableBody>
        </Table>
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
