import { Component, signal } from '@angular/core';
import { OsztalyComponent } from './osztaly/osztaly.component';

@Component({
  imports: [OsztalyComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('kreta');

  osztalyok:{nev: string,
    ofi: string,
    tanulok: {
      nev: string,
      jegyek: number[],
      hianyzik: boolean
    }[]
  }[]= [
    {
      nev: "13.c",
      ofi: "Tótin",
      tanulok:[{
        nev: "Kata",
        jegyek: [5,5,5,5,5,5],
        hianyzik: true
      },
      {
        nev: "Ricsi",
        jegyek: [5,5,5,5,5,5,5,5,5,5],
        hianyzik: false
      }]
      
    }
  ]
}