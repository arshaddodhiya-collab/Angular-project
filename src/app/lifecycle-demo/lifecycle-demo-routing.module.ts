import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LifecycleParentComponent } from './lifecycle-parent/lifecycle-parent.component';

const routes: Routes = [
  { path: '', component: LifecycleParentComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LifecycleDemoRoutingModule { }
