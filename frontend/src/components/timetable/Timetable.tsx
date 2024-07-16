import { Paper, Table, TableBody, TableContainer, TableHead, TableRow } from "@mui/material";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import { styled } from "@mui/material/styles";
import axios from "axios";
import { useEffect, useState } from "react";
import LoadingPage from "../../pages/LoadingPage";
import TimetableData from "../../types/TimetableData";
import { formatTime } from "../../utils/time";
import MediaLoader from "../media/MediaLoader";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  paddingLeft: "10px",
  paddingRight: "10px",
  paddingTop: "6px",
  paddingBottom: "6px",

  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
    fontWeight: "bold",
    textAlign: "left", // Horizontale Ausrichtung

    paddingTop: "16px",
    paddingBottom: "16px",
  },
  [`&.${tableCellClasses.body}`]: {
    textAlign: "left", // Horizontale Ausrichtung
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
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

        for (const course of response.data) {
          course.start_time = new Date(course.start_time);
          course.end_time = new Date(course.end_time);
        }

        setTimetableData(response.data); // Speichern der verarbeiteten Daten im State
      } catch (error) {
        console.error("Error fetching Timetable data:", error);
      }
    };

    // Call fetch data on render and then set the interval
    fetchData();
    const interval = setInterval(fetchData, pollingInterval);

    // Cleanup the interval on component unmount
    return () => clearInterval(interval);
  }, []); // Empty dependency array to ensure this runs only once on mount

  if (!timetableData) return <LoadingPage />;

  const now = new Date();

  //Boolean to check if we need to show a Fullscreen Media
  if (timetableData?.length === 0 || timetableData[timetableData.length - 1]?.end_time < now) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="w-full text-center">
          <MediaLoader displayOption="fullscreen" />
          <h1 className="p-5">keine weiteren Termine</h1>
        </div>
      </div>
    );
  }

  function arrayToString<T>(array: T[], separator: string = ", "): string {
    let result = "";
    array.map((lecture, i) => {
      result += i === array.length - 1 ? lecture : lecture + separator;
    });
    return result;
  }

  return (
    <TableContainer component={Paper}>
      <Table stickyHeader sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell sx={{ maxWidth: "fit-content", whiteSpace: "nowrap" }}>Aktiv</StyledTableCell>
            <StyledTableCell sx={{ maxWidth: "max-content", whiteSpace: "nowrap" }}>Beginn</StyledTableCell>
            <StyledTableCell>Veranstaltung</StyledTableCell>
            <StyledTableCell>Dozent</StyledTableCell>
            <StyledTableCell sx={{ maxWidth: "min-content", whiteSpace: "nowrap" }}>Sem</StyledTableCell>
            <StyledTableCell sx={{ maxWidth: "fit-content", whiteSpace: "nowrap" }}>Raum</StyledTableCell>
            <StyledTableCell>Bemerkung</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {
            // Render the schedule data
            timetableData &&
              timetableData.map((row: TimetableData, index) => {
                const startsSoon = row.start_time > now && row.start_time <= new Date(now.getTime() + 15 * 60 * 1000);
                const isActive = row.start_time <= now && row.end_time >= now;

                // Skip the courses that have ended
                if (row.end_time < now) {
                  return null;
                }

                return (
                  <StyledTableRow key={index}>
                    <StyledTableCell
                      style={{ backgroundColor: isActive ? "red" : startsSoon ? "orange" : "transparent" }}
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      {isActive
                        ? "Läuft"
                        : startsSoon
                          ? new Date(row.start_time.getTime() - now.getTime()).getMinutes() + "min"
                          : ""}
                    </StyledTableCell>
                    <StyledTableCell sx={{ whiteSpace: "nowrap" }}>{formatTime(row.start_time)}</StyledTableCell>
                    <StyledTableCell> {row.name} </StyledTableCell>
                    <StyledTableCell> {arrayToString(row.lecturer)}</StyledTableCell>
                    <StyledTableCell sx={{ whiteSpace: "nowrap" }}>
                      {arrayToString(row.teaching_semester)}
                    </StyledTableCell>
                    <StyledTableCell sx={{ whiteSpace: "nowrap" }}>{row.room}</StyledTableCell>
                    <StyledTableCell> {row.extended_info} </StyledTableCell>
                  </StyledTableRow>
                );
              })
          }
        </TableBody>
      </Table>
    </TableContainer>
  );
}
