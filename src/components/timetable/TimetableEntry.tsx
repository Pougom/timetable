import TimetableData from "./TimetableData";
import "./timetable.css";

export default function TimetableEntry({
  data,
}: Readonly<{ data: TimetableData }>) {
  return (
    <tr className="bg-white border-b">
      <td id="table-cell">{data.start_time}</td>
      <td id="table-cell">{data.event_name}</td>
      <td id="table-cell">{data.lecturer}</td>
      <td id="table-cell">{data.teaching_semester}</td>
      <td id="table-cell">{data.room}</td>
      <td id="table-cell">{data.comment}</td>
    </tr>
  );
}
