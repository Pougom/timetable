export default interface Media {
  id: number;
  name: string;
  file_name: string;
  file_type: string;
  file_data?: string;
  file?: File;
  display_option: string;
  duration?: number;
  created_at: string;
}
