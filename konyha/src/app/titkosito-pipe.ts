import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titkosito',
})
export class TitkositoPipe implements PipeTransform {
  transform(value: string, titkositott:boolean): string {
    let eredmeny="";
    const maganhangzok="aáeéiíoóöőuúüű";
    if (titkositott) {
      for (const c of value.split('').reverse().join('')) {
        if (maganhangzok.includes(c)) eredmeny+="💀"
        else eredmeny += c;
      }
    }
    else eredmeny = value.toUpperCase();
    return eredmeny;
  }
}
