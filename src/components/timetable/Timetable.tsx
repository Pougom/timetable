import { useState, useEffect } from "react";
import axios from "axios";

import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

import TimetableData from "./TimetableData";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

// Polling interval in milliseconds for newer data
const pollingInterval = 1000 * 60 * 5; // 5 minutes

export default function Timetable() {
  const [timetableData, setTimetableData] = useState<TimetableData[]>();

  useEffect(() => {
    // Function to fetch data
    const fetchData = async () => {
      try {
        const response = await axios.get("/api/course/today");
        setTimetableData(response.data);
      } catch (error) {
        console.error("Error fetching schedule data:", error);
      }
    };

    // Call fetch data on render and then set the interval
    fetchData();
    const interval = setInterval(fetchData, pollingInterval);

    // Cleanup the interval on component unmount
    return () => clearInterval(interval);
  }, []); // Empty dependency array to ensure this runs only once on mount

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Beginn</StyledTableCell>
            <StyledTableCell>Veranstaltung</StyledTableCell>
            <StyledTableCell>Dozent</StyledTableCell>
            <StyledTableCell>Semester</StyledTableCell>
            <StyledTableCell>Raum</StyledTableCell>
            <StyledTableCell>Bemerkung</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {
            // Render the schedule data
            timetableData &&
              timetableData.map((row: TimetableData, index) => (
                <StyledTableRow key={index}>
                  <StyledTableCell> {row.start_time} </StyledTableCell>
                  <StyledTableCell> {row.event_name} </StyledTableCell>
                  <StyledTableCell> {row.lecturer} </StyledTableCell>
                  <StyledTableCell> {row.teaching_semester} </StyledTableCell>
                  <StyledTableCell> {row.room} </StyledTableCell>
                  <StyledTableCell> {row.comment} </StyledTableCell>
                </StyledTableRow>
              ))
          }
        </TableBody>
      </Table>
    </TableContainer>
  );
}
