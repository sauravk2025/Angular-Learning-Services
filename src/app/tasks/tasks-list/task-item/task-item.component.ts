import { Component, computed, inject, input, OnChanges, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Task, TaskStatus } from '../../task.model';
import { TaskService } from '../../../tasks.service';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.css',
})
export class TaskItemComponent {
    task = input.required<Task>();  
    dataChange = output()

    public taskService = inject(TaskService)
    
    // ngOnChanges()
    // {
    //   console.log('inside task-item',this.task());

    // }

  taskStatus = computed(() => {
    switch (this.task().status) {
      case 'OPEN':
        return 'Open';
      case 'IN_PROGRESS':
        return 'Working on it';
      case 'DONE':
        return 'Completed';
      default:
        return 'Open';
    }
  });

  onChangeTaskStatus(taskId: string, status: string) {
    let newStatus: TaskStatus = 'OPEN';
    switch (status) {
      case 'OPEN':
        newStatus = 'OPEN';
        break;
      case 'IN_PROGRESS':
        newStatus = 'IN_PROGRESS';
        break;
      case 'DONE':
        newStatus = 'DONE';
        break;
      default:
        break;
    }

    this.taskService.upDateTask(taskId,newStatus)
    // console.log('task id:',this.task().id, 'task status:',this.task().status)

  }



}
