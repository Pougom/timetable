import { styled, TableCell, tableCellClasses, TableRow } from "@mui/material";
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
  return (
    <TableRow>
      <TableCell className={`rounded-3xl ${status.latency === -1 ? "bg-red-600" : "bg-green-600"}`} />
      <BoldTableCell>{name}</BoldTableCell>
      <TableCell>{status.latency}</TableCell>

      {(status as DatabaseServiceStatus).host && <TableCell>{(status as DatabaseServiceStatus).host}</TableCell>}
      {(status as DatabaseServiceStatus).port && <TableCell>{(status as DatabaseServiceStatus).port}</TableCell>}

      {(status as DatabaseServiceStatus).name ? (
        <TableCell>{(status as DatabaseServiceStatus).user}</TableCell>
      ) : (
        (status as MailServiceStatus).mail && <TableCell>{(status as MailServiceStatus).mail}</TableCell>
      )}
    </TableRow>
  );
}
