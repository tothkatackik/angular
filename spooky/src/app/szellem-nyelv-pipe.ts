import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'szellemNyelv',
  pure: true
})
export class SzellemNyelvPipe implements PipeTransform {
  transform(value: string, ijesztesiString:'kicsi'|'nagy'='kicsi'):string {
    let eredmeny:string="";
    const magasMag = "eéiíöőüű";
    const melyMag = "aáoóuú";
    let magas=ijesztesiString=='kicsi'?"👻":"💀";
    let mely=ijesztesiString=='kicsi'?"🎃":"🕷️";
    for (const c of value) {
      if (magasMag.includes(c.toLowerCase())) eredmeny+=magas
      else if (melyMag.includes(c.toLowerCase())) eredmeny+=mely
      else eredmeny += c
    }
    return eredmeny;
  }
}
