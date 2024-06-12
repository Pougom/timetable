import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import { useEffect, useState } from "react";
import { BackendLatency } from "../../components/text/Latency";
import { queryMailServerStatus } from "../../services/MailServer";
import ServiceStatus from "../../types/ServiceStatus";

export default function Allgemein() {
  const [mailServerStatus, setMailServerStatus] = useState<ServiceStatus>({
    available: false,
    latency: null,
    address: null,
    port: null,
    host: null,
    user: null,
  });

  // const [databaseStatus, setDatabaseStatus] = useState<DatabaseStatus>({
  //   available: false,
  //   latency: -1,
  //   address: null,
  //   port: null,
  //   host: null,
  //   user: null,
  // });

  useEffect(() => {
    const interval = setInterval(() => {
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
    }, 10000);
    return () => clearInterval(interval);
  }, [mailServerStatus]);

  useEffect(() => {
    const interval = setInterval(() => {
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
    }, 10000);
    return () => clearInterval(interval);
  }, [mailServerStatus]);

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
              <TableCell>{mailServerStatus.available}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Ping</TableCell>
              <TableCell>{mailServerStatus.latency}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Address</TableCell>
              <TableCell>{mailServerStatus.address}</TableCell>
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
        <h2>Datenbanken</h2>
        <Table sx={{ minWidth: 180 }} aria-label="simple table">
          <TableBody>
            <TableRow>
              <TableCell>Ping</TableCell>
              <TableCell>{/*  <DatabaseLatency /> */}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Hostname:Port</TableCell>
              <TableCell>{/* <DatabaseHostnamePort /> */}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Datenbank</TableCell>
              {/* <TableCell></TableCell> */}
            </TableRow>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell>{/* <DataseUser /> */}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </>
  );
}
