import { ChangeDetectorRef, Component, EventEmitter, Input, Output, SimpleChange } from '@angular/core';
import { eredmeny, Gladiator } from '../gladiator/gladiator.model';
import { GladiatorComponent } from '../gladiator/gladiator.component';

@Component({
  imports: [GladiatorComponent],
  selector: 'app-arena',
  styleUrl: './arena.component.scss',
  templateUrl: './arena.component.html',
})
export class ArenaComponent {
  @Input() fighters!:Gladiator[]; // fighters?? foo fighters????
  @Input() inArena!:boolean;

  @Output() harceredmeny = new EventEmitter<eredmeny>();

  timer:any;
  csata:boolean=true;

  constructor(private readonly chr:ChangeDetectorRef) {}

  ngOnInit() {
    this.timer=setInterval(()=>{
      this.fight()
    }, 1000);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }

  random(a:number, b:number) {
    return Math.floor(Math.random()*(b-a+1)+a);
  }

  fight() {
    let f, s;
    if (this.random(0, 99) < 50) {
      f=0;
      s=1;
    }
    else {
      f=1;
      s=0;
    }
    let attack = this.random(0, this.fighters[f].tamadas);
    this.fighters[s] = {...this.fighters[s], hp:this.fighters[s].hp-=attack};
    if (this.fighters[s].hp>0) {
      attack = this.random(0, this.fighters[s].tamadas);
      this.fighters[f] = {...this.fighters[f], hp:this.fighters[f].hp-=attack}
    }
    if (this.fighters.some(x => x.hp <= 0)) {
      this.csata = false
      clearInterval(this.timer);
    }
    this.chr.detectChanges();
  }

  eletbenMarad(elet:boolean) {
    this.harceredmeny.emit({
      winner: this.fighters[0].hp>0?this.fighters[0]:this.fighters[1],
      loser: this.fighters[0].hp>0?this.fighters[1]:this.fighters[0],
      choice: elet
    });
  }

  gyogyit(g:Gladiator) {
    if (this.csata) {
      g.hp++;
      if (g.hp>=100) g.hp=100;
    }
  }

  ngOnChanges(change:SimpleChange) {
    console.log(change);
  }
}
