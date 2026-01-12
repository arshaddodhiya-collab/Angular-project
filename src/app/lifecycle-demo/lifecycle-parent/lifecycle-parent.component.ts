import { Component } from '@angular/core';

@Component({
  selector: 'app-lifecycle-parent',
  templateUrl: './lifecycle-parent.component.html'
})
export class LifecycleParentComponent {

  showChild = true;
  parentMessage = 'Hello Child';

  toggleChild() {
    this.showChild = !this.showChild;
  }

  changeMessage() {
    this.parentMessage = 'Message changed at ' + new Date().toLocaleTimeString();
  }
}
