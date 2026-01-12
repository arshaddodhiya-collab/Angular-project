import {
  Component,
  Input,
  OnInit,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

@Component({
  selector: 'app-lifecycle-child',
  templateUrl: './lifecycle-child.component.html'
})
export class LifecycleChildComponent
  implements OnInit, OnChanges, AfterViewInit, OnDestroy {

  @Input() message!: string;

  constructor() {
    console.log('1️⃣ constructor');
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('2️⃣ ngOnChanges', changes);
  }

  ngOnInit() {
    console.log('3️⃣ ngOnInit');
  }

  ngAfterViewInit() {
    console.log('4️⃣ ngAfterViewInit');
  }

  ngOnDestroy() {
    console.log('5️⃣ ngOnDestroy');
  }
}
