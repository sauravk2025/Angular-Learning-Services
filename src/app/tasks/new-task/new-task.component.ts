import { Component, ElementRef, inject, output, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../task.model';
import { TaskService } from '../../tasks.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {

  private formEl = viewChild<ElementRef<HTMLFormElement>>('form');
  
  private taskService = inject(TaskService)

  formTasks = output<Task>()

  onAddTask(title:string, description:string) {
    
    this.taskService.addTask({title, description})
     this.formEl()?.nativeElement.reset();
    // if(title.value && description.value){

    //   this.taskService.taskList.push({
    //     id:(Math.random()*10).toString(),
    //     title:title.value,
    //     description:description.value,
    //     status:"OPEN"
    //   });

    //   this.taskService.tasks.push({
    //     id:(Math.random()*10).toString(),
    //     title:title.value,
    //     description:description.value,
    //     status:"OPEN"
    //   })


      // this.formTasks.emit({
      //   id:(Math.random()*10).toString(),
      //   title:title.value,
      //   description:description.value,
      //   status:"OPEN"
      // })
  
      //this.formEl()?.nativeElement.reset();

    }
  }

