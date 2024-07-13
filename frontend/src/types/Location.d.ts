export default interface Location {
  id: number;
  version: number;
  name: string;
  parent_location_id?: number;
  archived: boolean;
}
