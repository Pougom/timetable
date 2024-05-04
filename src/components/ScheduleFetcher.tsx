import { useState, useEffect } from 'react';
import axios from 'axios';
import ScheduleRow from '../timetable/ScheduleRow';

const ScheduleFetcher = () => {
  const [scheduleData, setScheduleData] = useState([]);

  useEffect(() => {
    const fetchScheduleData = async () => {
      try {
        const response = await axios.get('/api/course/today');
        const formattedData = response.data.map((course: { start_time: string; start_date: string; 
            end_time: string; end_date: string; event_name: string; lecturer: string; 
            teaching_semester: number; room: string; comment: string; }) => ({
          start_time: course.start_time,
          start_date: course.start_date,
          end_time: course.end_time,
          end_date: course.end_date,
          event_name: course.event_name,
          lecturer: course.lecturer,
          teaching_semester: course.teaching_semester,
          room: course.room,
          comment: course.comment
        }));
        setScheduleData(formattedData);
      } catch (error) {
        console.error('Error fetching schedule data:', error);
      }
    };

    fetchScheduleData();
  }, []);

  return (
        <div className="bg-gray-100 p-4">
            <div className="overflow-x-auto relative shadow-md sm:rounded-lg">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" id='table-cell'>Beginn</th>
                            <th scope="col" id='table-cell'>Veranstaltung</th>
                            <th scope="col" id='table-cell'>Dozent</th>
                            <th scope="col" id='table-cell'>Raum</th>
                            <th scope="col" id='table-cell'>Bemerkung</th>
                        </tr>
                    </thead>
                    <tbody>
                        {scheduleData.map((row, index) => (
                        <ScheduleRow key={index} data={row} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ScheduleFetcher;
