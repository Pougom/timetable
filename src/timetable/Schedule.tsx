import ScheduleRow, { ScheduleData } from './ScheduleRow';
import './schedule.css';


const scheduleData: ScheduleData[] = [
    { time: '18:30', event: 'Vorlesung Grundlagen der Informatik 1', lecturer: 'Prof. Dr. Müller', room: 'A1.01', note: '' },
    { time: '20:00', event: 'Übung Grundlagen der Informatik 2', lecturer: 'Dr. Schmidt', room: 'A1.01', note: '' }
];


export default function Schedule() {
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
}
