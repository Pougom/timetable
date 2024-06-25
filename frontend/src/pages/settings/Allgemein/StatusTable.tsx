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

        {"mailAddress" in status && (
          <TableRow>
            <TableCell>Address</TableCell>
            <TableCell>{status.mailAddress}</TableCell>
          </TableRow>
        )}

        {user?.isadmin && (
          <>
            {"name" in status && (
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>{status.name}</TableCell>
              </TableRow>
            )}
            {"host" in status && (
              <TableRow>
                <TableCell>Host</TableCell>
                <TableCell>{status.host}</TableCell>
              </TableRow>
            )}
            {"port" in status && (
              <TableRow>
                <TableCell>Port</TableCell>
                <TableCell>{status.port}</TableCell>
              </TableRow>
            )}
            {"user" in status && (
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>{status.user}</TableCell>
              </TableRow>
            )}
          </>
        )}
      </TableBody>
    </Table>
  );
}
