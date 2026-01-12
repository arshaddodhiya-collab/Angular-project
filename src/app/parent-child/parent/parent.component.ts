import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html'
})
export class ParentComponent {

  items = [
    { id: 1, name: 'Task A', status: 'Pending' },
    { id: 2, name: 'Task B', status: 'Completed' },
    { id: 3, name: 'Task C', status: 'In Progress' }
  ];

  onDelete(id: number) {
    this.items = this.items.filter(item => item.id !== id);
  }
}
