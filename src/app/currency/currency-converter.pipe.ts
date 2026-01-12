import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConverter'
})
export class CurrencyConverterPipe implements PipeTransform {

  transform(
    amount: number,
    rate: number,
    symbol: string = '₹'
  ): string {
    if (!amount || !rate) return '';

    const converted = amount * rate;
    return `${symbol} ${converted.toFixed(2)}`;
  }
}
