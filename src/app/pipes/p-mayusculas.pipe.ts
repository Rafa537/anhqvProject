import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pMayusculas'
})
export class PMayusculasPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return '';
    return value.toUpperCase();
  }
}
