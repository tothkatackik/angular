import { ChangeDetectorRef, Component, signal, SimpleChange } from '@angular/core';
import { eredmeny, Gladiator } from './gladiator/gladiator.model';
import { GladiatorComponent } from './gladiator/gladiator.component';
import { ArenaComponent } from './arena/arena.component';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [GladiatorComponent, ArenaComponent, FormsModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  gladiators:Gladiator[] = [
    { id: 1, nev: 'Santana', hp: 100, tamadas: 25, maxHP: 100, gyozelmekSzama: 0, legjobb: false }, // oszlop ferfiiiiiiii
    { id: 2, nev: 'Esidisi', hp: 100, tamadas: 26, maxHP: 100, gyozelmekSzama: 0, legjobb: false },
    { id: 3, nev: 'Wamuu', hp: 100, tamadas: 27, maxHP: 100, gyozelmekSzama: 0, legjobb: false },
    { id: 4, nev: 'Kars', hp: 100, tamadas: 28, maxHP: 100, gyozelmekSzama: 0, legjobb: false }
  ];
  nev:string|null=null;
  maxHP:number|null=null;
  tamadas:number|null=null;

  chosen:Gladiator[] = [];

  constructor(private readonly chr:ChangeDetectorRef) {};
  timer:any;

  choose(g:Gladiator) {
    if (this.chosen.length==0 || !(this.chosen[0].id == g.id)) this.chosen.push(g);
  }

  choice(life: boolean) {
    console.log(life);
  }

  eredmenyhirdetes(event:eredmeny) {
    this.chosen=[];
    let gyoztes = this.gladiators[this.gladiators.findIndex(x=> x.id == event.winner.id)];
    this.gladiators[this.gladiators.findIndex(x=> x.id == event.winner.id)] = {
      ...gyoztes,
      maxHP: gyoztes.maxHP+10,
      gyozelmekSzama: gyoztes.gyozelmekSzama+1,
      hp: gyoztes.maxHP+10
    };
    if (!event.choice) {
      this.gladiators.splice(this.gladiators.findIndex(x=> x.id == event.loser.id), 1);
    }
    else {
      let vesztes = this.gladiators[this.gladiators.findIndex(x=> x.id == event.loser.id)];
      this.gladiators[this.gladiators.findIndex(x=> x.id == event.loser.id)] = {
        ...vesztes,
        hp: 1
      };
    }
    this.kiALegjobb();
  }

  newFighter() {
    if (this.nev && this.maxHP && this.tamadas) {
      let gladiator:Gladiator = {
        id: this.gladiators.length+1,
        nev: this.nev,
        hp: this.maxHP,
        tamadas: this.tamadas,
        maxHP: this.maxHP,
        gyozelmekSzama: 0,
        legjobb: false
      }
      this.gladiators.push(gladiator);
    }
  }

  kiALegjobb() {
    let best = this.gladiators.find(x => x.gyozelmekSzama == Math.max(...this.gladiators.map(y => y.gyozelmekSzama)))!;
    this.gladiators[this.gladiators.findIndex(x => x.id == best.id)] = {
      ...best,
      legjobb: true
    };
    for (const g of this.gladiators) {
      if (!(g.id==best.id)) g.legjobb=false;
    }
  }

  // ngOnChanges(change:SimpleChange) {
  //   console.log(change);
  // }

  ngOnInit() {
    this.timer=setInterval(()=>{
    for (let i = 0; i < this.gladiators.length; i++) {
      let temp = this.gladiators[i];
      if (temp.hp<temp.maxHP && !(this.chosen.includes(temp))) {
        this.gladiators[i] = {...temp, hp: temp.hp+1 };
      }
    }
    this.chr.detectChanges();
    },1000);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
