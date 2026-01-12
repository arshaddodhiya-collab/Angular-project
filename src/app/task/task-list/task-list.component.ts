import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {

  tasks = [
    { id: 1, title: 'Learn Angular Routing', desc: 'Understand route params' },
    { id: 2, title: 'Build Status Board', desc: 'Practice dynamic styling' },
    { id: 3, title: 'Theme Toggle', desc: 'Global styling feature' }
  ];

  constructor(
    private router: Router,
    private taskService: TaskService
  ) {}

  openTask(task: any) {
    this.taskService.selectedTask = task;
    this.router.navigate(['/task', task.id]);
  }
}