import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'status-board',
    loadChildren: () =>
      import('./status-board/status-board.module').then(
        (m) => m.StatusBoardModule
      ),
  },
  {
    path: 'test',
    loadComponent: () =>
      import('./test/test.component').then((m) => m.TestComponent),
  },
  {
    path: 'task',
    loadChildren: () => import('./task/task.module').then((m) => m.TaskModule),
  },
  {
    path: 'reactive-form',
    loadChildren: () =>
      import('./reactive-form/reactive-form.module').then(
        (m) => m.ReactiveFormModule
      ),
  },
  {
    path: 'parent-child',
    loadChildren: () =>
      import('./parent-child/parent-child.module').then(
        (m) => m.ParentChildModule
      ),
  },
  {
    path: 'currency',
    loadChildren: () =>
      import('./currency/currency.module').then((m) => m.CurrencyModule),
  },
  {
  path: 'lifecycle-demo',
  loadChildren: () =>
    import('./lifecycle-demo/lifecycle-demo.module')
      .then(m => m.LifecycleDemoModule)
}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
