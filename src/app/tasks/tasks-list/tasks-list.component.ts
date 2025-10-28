import { Component, computed, inject, input, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';

import { TaskItemComponent } from './task-item/task-item.component';
import { Task, TASK_STATUS_OPTIONS, TaskStatusOptions } from '../task.model';
import { TaskService } from '../../tasks.service';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  imports: [TaskItemComponent],
  providers:[{
    provide:TASK_STATUS_OPTIONS,
    useValue:TaskStatusOptions
  }]
})
export class TasksListComponent{

  //newTasks = input.required<Task | null >()

  private taskService = inject(TaskService)

  selectedFilter = signal<string>('ALL');
  
  // tasks = this.taskService.allTasks //read only the task

  tasks = computed(()=>{
    switch (this.selectedFilter()) {
      case 'ALL':return this.taskService.allTasks()
                  break;
      case 'OPEN':return this.taskService.allTasks().filter((item)=>item.status=='OPEN')
                  break;
      case 'DONE':return this.taskService.allTasks().filter((item)=>item.status=='DONE')
                  break;
      case 'IN_PROGRESS':return this.taskService.allTasks().filter((item)=>item.status=='IN_PROGRESS')
                  break;
    
      default:
          return this.taskService.allTasks()
    }
  })


  onChangeTasksFilter(filter: string) {

    this.selectedFilter.set(filter);
   
  }
}
