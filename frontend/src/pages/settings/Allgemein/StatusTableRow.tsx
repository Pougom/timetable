import { styled, TableCell, tableCellClasses, TableRow } from "@mui/material";
import { useAuth } from "../../../context/AuthProvider";
import { BackendStatus, DatabaseServiceStatus, MailServiceStatus } from "../../../types/ServiceStatus";

export const BoldTableCell = styled(TableCell)(() => ({
  fontWeight: "bold",
  [`&.${tableCellClasses.head}`]: {
    fontSize: 16,
  },
}));

export default function StatusTableRow({
  status,
  name,
}: {
  status: MailServiceStatus | DatabaseServiceStatus | BackendStatus;
  name: string;
}) {
  const { user } = useAuth();

  return (
    <TableRow>
      <TableCell>
        <div className={`h-4 w-4 rounded-3xl ${status.isRunning ? "bg-green-600" : "bg-red-600"}`}></div>
      </TableCell>
      <BoldTableCell>{name}</BoldTableCell>
      <TableCell>{status.latency}</TableCell>

      {user?.isadmin && (
        <>
          <TableCell> {(status as DatabaseServiceStatus).host && (status as DatabaseServiceStatus).host}</TableCell>
          <TableCell> {(status as DatabaseServiceStatus).port && (status as DatabaseServiceStatus).port}</TableCell>
        </>
      )}

      <TableCell>
        {(status as DatabaseServiceStatus).name
          ? (status as DatabaseServiceStatus).user
          : (status as MailServiceStatus).mail && (status as MailServiceStatus).mail}
      </TableCell>

      <TableCell> {(status as MailServiceStatus).error && (status as MailServiceStatus).error}</TableCell>
    </TableRow>
  );
}
