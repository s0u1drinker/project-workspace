import type { ISprint, ISprintStat } from './types';

export const sprints = $state<ISprint[]>([
  {
    id: '1',
    idProject: '1',
    tasksCount: 32,
    myTaskList: ['1'],
    dateStart: '',
    dateEnd: '',
    percentComplete: 80,
    status: 'progress'
  },
  {
    id: '2',
    idProject: '2',
    tasksCount: 24,
    myTaskList: ['2'],
    dateStart: '',
    dateEnd: '',
    percentComplete: 93,
    status: 'finish'
  },
  {
    id: '3',
    idProject: '3',
    tasksCount: 18,
    myTaskList: ['3'],
    dateStart: '',
    dateEnd: '',
    percentComplete: 100,
    status: 'finish'
  }
]);

/**
 * Возвращает данные о спринте по идентификатору.
 * @param idSprint Идентификатор спринта.
 * @returns Данные о спринте.
 */
function getSprintDataById(idSprint: string): ISprint | undefined {
  return sprints.find((sprint) => sprint.id === idSprint);
}

/**
 * Возвращает статистику по спринту.
 * @param idSprint Идентификатор спринта.
 * @returns Статистика по спринту.
 */
export function getSprintStatById(idSprint: string): ISprintStat | null {
  const sprintData = getSprintDataById(idSprint);

  if (!sprintData) return null;

  return {
    tasksCount: sprintData.tasksCount,
    percentComplete: sprintData.percentComplete,
    myTasksCount: sprintData.myTaskList.length,
    myTasksCompleteCount: sprintData.myTaskList.length,
    daysToDeadline: 5
  };
}
