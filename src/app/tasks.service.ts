import { Injectable, signal } from '@angular/core';
import { Task, TaskStatus } from './tasks/task.model';


@Injectable({
  providedIn: 'root'
})

export class TaskService {

  private tasks = signal<Task[]>([]) //writable signal but since it is private we can use it only here

  allTasks =  this.tasks.asReadonly() //you can read only its value and cannot do set or update operation inside it


  addTask(taskData: { title: string; description: string; }) {
    
    if(taskData.title && taskData.description){

        const newTask:Task = {
          ...taskData, //what is recieved as argument
          id:Math.random().toString(),
          status:'OPEN'
          
        }

        this.tasks.update((oldTask)=>[...oldTask,newTask])
    }
  }

  upDateTask(taskId:string,status:TaskStatus)
  {
    this.tasks.update((item)=>item.map((it)=>
      it.id == taskId ? {...it,status:status} :it
    ))
  }


}
