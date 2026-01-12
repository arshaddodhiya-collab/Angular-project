import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StatusBoardRoutingModule } from './status-board-routing.module';
import { StatusBoardComponent } from './status-board.component';


@NgModule({
  imports: [
    CommonModule,
    StatusBoardRoutingModule
  ]
})
export class StatusBoardModule { }
