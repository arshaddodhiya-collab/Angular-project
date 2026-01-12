import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LifecycleDemoRoutingModule } from './lifecycle-demo-routing.module';
import { LifecycleParentComponent } from './lifecycle-parent/lifecycle-parent.component';
import { LifecycleChildComponent } from './lifecycle-child/lifecycle-child.component';


@NgModule({
  declarations: [
    LifecycleParentComponent,
    LifecycleChildComponent
  ],
  imports: [
    CommonModule,
    LifecycleDemoRoutingModule
  ]
})
export class LifecycleDemoModule { }
