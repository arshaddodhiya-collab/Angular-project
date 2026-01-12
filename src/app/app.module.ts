import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
// import { TestComponent } from './test/test.component';
// import { CurrencyComponent } from './currency/currency.component';
// import { CurrencyConverterPipe } from './currency/currency-converter.pipe';

@NgModule({
  declarations: [
    AppComponent,
    // CurrencyComponent,
    // CurrencyConverterPipe,
    // TestComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
