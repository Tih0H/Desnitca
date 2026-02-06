export default interface ITemple {
  id: number;
  photo: string;
  title: string;
  website: string;
  schedules: IScheduleData[];
}

export interface IScheduleData {
  id: number,
  formatted_date: string,
  time: string,
  service_type: string,
  additional_info: string | null,
}

export interface ISchedulePageData {
  title: string;
  description: string;
}
