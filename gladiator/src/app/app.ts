import { Component, signal } from '@angular/core';
import { Gladiator } from './gladiator/gladiator.model';
import { GladiatorComponent } from './gladiator/gladiator.component';
import { ArenaComponent } from './arena/arena.component';

@Component({
  imports: [GladiatorComponent, ArenaComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  gladiators:Gladiator[] = [
    { id: 1, nev: 'Spartacus', hp: 100, tamadas: 25 }, // elfelejtettem a negyedik nevet sonion
    { id: 2, nev: 'Esidisi', hp: 100, tamadas: 26 },
    { id: 3, nev: 'Wamuu', hp: 100, tamadas: 27 },
    { id: 4, nev: 'Kars', hp: 100, tamadas: 28 }
  ];

  chosen:Gladiator[] = [];

  choose(g:Gladiator) {
    this.chosen.push(g);
  }

  choice(life: boolean) {
    console.log(life);
  }
}
