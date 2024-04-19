export interface ScheduleData {
    time: string;
    event: string;
    lecturer: string;
    room: string;
    note: string;
};

export default function ScheduleRow({ data }: Readonly<{ data: ScheduleData }>) {
    return (
        <tr className="bg-white border-b">
            <td id='table-cell'>{data.time}</td>
            <td id='table-cell'>{data.event}</td>
            <td id='table-cell'>{data.lecturer}</td>
            <td id='table-cell'>{data.room}</td>
            <td id='table-cell'>{data.note}</td>
        </tr>
    );
}
