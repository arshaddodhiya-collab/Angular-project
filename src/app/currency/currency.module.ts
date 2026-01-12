import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CurrencyRoutingModule } from './currency-routing.module';
import { CurrencyComponent } from './currency.component';
import { CurrencyConverterPipe } from './currency-converter.pipe';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    CurrencyComponent,
    CurrencyConverterPipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    CurrencyRoutingModule
  ]
})
export class CurrencyModule { }
