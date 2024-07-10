export default interface TimetableData {
  start_time: Date;
  end_time: Date;
  name: string[];
  lecturer: string[];
  teaching_semester: number[];
  room: string;
  extended_info: string[];
}
