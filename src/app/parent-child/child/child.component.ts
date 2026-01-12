import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html'
})
export class ChildComponent {

  @Input() data!: { id: number; name: string; status: string };

  @Output() delete = new EventEmitter<number>();

  remove() {
    this.delete.emit(this.data.id);
  }
}
