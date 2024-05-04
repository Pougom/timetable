export interface ScheduleData {
    start_time: string;
    start_date: string;
    end_time: string;
    end_date: string;
    event_name: string;
    lecturer: string;
    teaching_semester: number;
    room: string;
    comment: string;
  }
  

export default function ScheduleRow({ data }: Readonly<{ data: ScheduleData }>) {
    return (
        <tr className="bg-white border-b">
            <td id='table-cell'>{data.start_time}</td>
            <td id='table-cell'>{data.event_name}</td>
            <td id='table-cell'>{data.lecturer}</td>
            <td id='table-cell'>{data.room}</td>
            <td id='table-cell'>{data.comment}</td>
        </tr>
    );
}
