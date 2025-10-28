import { InjectionToken } from "@angular/core";

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';

type taskstatusoptions = {

  value : 'OPEN' | 'IN_PROGRESS' | 'DONE',
  taskStatus: string,
  text:string

}

export const TASK_STATUS_OPTIONS = new InjectionToken<taskstatusoptions>('task-status-options')


export const TaskStatusOptions : taskstatusoptions[] =[
  {
    value:'OPEN',
    taskStatus:'OPEN',
    text:'OPEN'
  },
    {
    value:'IN_PROGRESS',
    taskStatus:'IN_PROGRESS',
    text:'IN_PROGRESS'
  },
    {
    value:'DONE',
    taskStatus:'DONE',
    text:'DONE'
  }
]


export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
