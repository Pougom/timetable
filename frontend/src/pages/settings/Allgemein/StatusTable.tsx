import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import { BackendStatus, DatabaseServiceStatus, MailServiceStatus } from "../../../types/ServiceStatus";

export default function StatusTable({ status }: { status: MailServiceStatus | DatabaseServiceStatus | BackendStatus }) {
  return (
    <Table aria-label="simple table" size="small">
      <TableBody>
        <TableRow>
          <TableCell className={"rounded-l-xl " + (status.latency == -1 ? "bg-red-600" : "bg-green-600")}></TableCell>
          <TableCell className={"rounded-r-xl " + (status.latency == -1 ? "bg-red-600" : "bg-green-600")}></TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Ping</TableCell>
          <TableCell>{status.latency}</TableCell>
        </TableRow>

        {(status as MailServiceStatus).mailAddress && (
          <TableRow>
            <TableCell>Address</TableCell>
            <TableCell>{(status as MailServiceStatus).mailAddress}</TableCell>
          </TableRow>
        )}

        {(status as DatabaseServiceStatus).name && (
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>{(status as DatabaseServiceStatus).name}</TableCell>
          </TableRow>
        )}
        {(status as DatabaseServiceStatus).host && (
          <TableRow>
            <TableCell>Host</TableCell>
            <TableCell>{(status as DatabaseServiceStatus).host}</TableCell>
          </TableRow>
        )}
        {(status as DatabaseServiceStatus).port && (
          <TableRow>
            <TableCell>Port</TableCell>
            <TableCell>{(status as DatabaseServiceStatus).port}</TableCell>
          </TableRow>
        )}
        {(status as DatabaseServiceStatus).user && (
          <TableRow>
            <TableCell>User</TableCell>
            <TableCell>{(status as DatabaseServiceStatus).user}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
