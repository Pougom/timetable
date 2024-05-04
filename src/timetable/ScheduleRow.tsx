import ScheduleData from "./ScheduleData";

export default function ScheduleRow({
  data,
}: Readonly<{ data: ScheduleData }>) {
  return (
    <tr className="bg-white border-b">
      <td id="table-cell">{data.start_time}</td>
      <td id="table-cell">{data.event_name}</td>
      <td id="table-cell">{data.lecturer}</td>
      <td id="table-cell">{data.room}</td>
      <td id="table-cell">{data.comment}</td>
    </tr>
  );
}
