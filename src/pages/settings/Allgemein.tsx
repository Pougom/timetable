import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import BackendLatency from '../../components/text/BackendLatency';
import MailServerLatency from '../../components/text/MailServerLatency';

export default function Allgemein() {
  return (
    <>
      <h1 className="text-2xl mx-auto">Allgemeine Einstellungen</h1>
      <div className='w-1/3'>
        <h2>Backend</h2>
        <Table sx={{ minWidth: 180 }} aria-label="simple table">
          <TableBody>
            <TableRow>
              <TableCell>Ping</TableCell>
              <TableCell><BackendLatency /></TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <h2>Mailserver</h2>
        <Table sx={{ minWidth: 180 }} aria-label="simple table">
          <TableBody>
            <TableRow>
              <TableCell>Ping</TableCell>
              <TableCell><MailServerLatency /></TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Mailaddresse</TableCell>
              <TableCell><MailServerLatency /></TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Hostname:Port</TableCell>
              <TableCell><MailServerLatency /></TableCell>
            </TableRow>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell><MailServerLatency /></TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <h2>Datenbanken</h2>
        <Table sx={{ minWidth: 180 }} aria-label="simple table">
          <TableBody>
            <TableRow>
              <TableCell>Ping</TableCell>
              <TableCell><MailServerLatency /></TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Hostname:Port</TableCell>
              <TableCell><MailServerLatency /></TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Datenbank</TableCell>
              <TableCell><MailServerLatency /></TableCell>
            </TableRow>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell><MailServerLatency /></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </>
  );
}
