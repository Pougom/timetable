import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import User from "../../../models/User";
import { BackendStatus, DatabaseServiceStatus, MailServiceStatus } from "../../../types/ServiceStatus";

interface StatusTableProps {
  status: MailServiceStatus | DatabaseServiceStatus | BackendStatus;
  user?: User | null;
}

export default function StatusTable({ status, user }: StatusTableProps) {
  return (
    <Table aria-label="simple table" size="small">
      <TableBody>
        <TableRow>
          <TableCell>Available</TableCell>
          <TableCell className={"w-2/3 rounded-xl " + (status.available ? "bg-green-600" : "bg-red-600")}></TableCell>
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

        {user?.isadmin && (
          <>
            {(status as DatabaseServiceStatus).name && (
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>{(status as DatabaseServiceStatus).name}</TableCell>
              </TableRow>
            )}
            {/* {"host" in status && (
              <TableRow>
                <TableCell>Host</TableCell>
                <TableCell>{status.host}</TableCell>
              </TableRow>
            )} */}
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
          </>
        )}
      </TableBody>
    </Table>
  );
}
