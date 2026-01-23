export interface ScheduleList {
  start: string;
  end: string;
}

export interface ReceivedSchedule {
  originalStartTimeZone: any;
  start: { dateTime: string | number | Date };
  end: { dateTime: string | number | Date };
}
