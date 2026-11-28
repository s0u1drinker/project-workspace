type TSprintStatus = 'finish' | 'progress';

export interface ISprint {
  id: string;
  idProject: string;
  tasksCount: number;
  myTaskList: string[];
  dateStart: string;
  dateEnd: string;
  percentComplete: number;
  status: TSprintStatus;
}

export interface ISprintStat {
  tasksCount: number;
  daysToDeadline: number;
  percentComplete: number;
  myTasksCount: number;
  myTasksCompleteCount: number;
}
