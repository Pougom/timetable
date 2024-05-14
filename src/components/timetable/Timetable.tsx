import { useState, useEffect } from "react";
import axios from "axios";
import TimetableEntry from "./TimetableEntry";
import TimetableData from "./TimetableData";

// Polling interval in milliseconds for newer data
const pollingInterval = 10000;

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
    <div className="bg-gray-100 p-4">
      <div className="sm:h-420 lg:h-400 xl:h-full relative shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" id="table-cell">
                Beginn
              </th>
              <th scope="col" id="table-cell">
                Veranstaltung
              </th>
              <th scope="col" id="table-cell">
                Dozent
              </th>
              <th scope="col" id="table-cell">
                Semester
              </th>
              <th scope="col" id="table-cell">
                Raum
              </th>
              <th scope="col" id="table-cell">
                Bemerkung
              </th>
            </tr>
          </thead>
          <tbody>
            {
              // Render the schedule data
              timetableData &&
                timetableData.map((row, index) => (
                  <TimetableEntry key={index} data={row} />
                ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
