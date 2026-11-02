import { CurrencyPipe, DatePipe, NgStyle, UpperCasePipe } from '@angular/common';
import { ChangeDetectorRef, Component, Input, SimpleChange } from '@angular/core';

@Component({
  imports: [UpperCasePipe, DatePipe, CurrencyPipe, NgStyle],
  selector: 'app-keebo',
  styleUrl: './keebo.component.scss',
  templateUrl: './keebo.component.html',
})
export class KeeboComponent {
  @Input() olaj:number=0;

  nev:string="k1-b0";
  szuletesiIdo:Date=new Date();
  ar:number=676767;
  energiaszint:number=100;

  interval:any;

  hatterszin() {
    if (this.energiaszint <= 20) {
      return "veszely";
    }
    else if (this.energiaszint <= 50) {
      return "faradt";
    }
    else return "jolly";
  }

  constructor(private ref:ChangeDetectorRef) {
    console.log("1. uhhh fut a constructor");
  }
  
  ngOnChanges(changes:SimpleChange) {
    console.log("2. ngOnChanges: inputtttttt");
    console.log(changes);
    this.energiaszint+=20;
    if (this.energiaszint>100) this.energiaszint=100;
  }

  ngOnInit() {
    this.interval = setInterval(() => {
      if (this.energiaszint <= 0) {
        this.energiaszint=0;
      }
      this.energiaszint -= 5;
      this.ref.markForCheck();
    }, 1000);
  }

  ngAfterViewInit() {
    console.log("3. ngAfterViewInit: uhhh megjelennek a html cuccok");
  }

  ngOnDestroy() {
    clearInterval(this.interval);
    console.log("5: keebot brutalisan meggyilkoltuk");
  }
}
