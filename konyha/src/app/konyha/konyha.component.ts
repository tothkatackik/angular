import { ChangeDetectorRef, Component } from '@angular/core';
import { Osszetevo } from './osszetevo.model';
import { TitkositoPipe } from '../titkosito-pipe';
import { VarazseroPipe } from '../varazsero-pipe';
import { SzemmelVeres } from '../szemmel-veres';
import { UstbeDobas } from '../ustbe-dobas';

@Component({
  imports: [TitkositoPipe, VarazseroPipe, SzemmelVeres, UstbeDobas],
  selector: 'app-konyha',
  styleUrl: './konyha.component.scss',
  templateUrl: './konyha.component.html',
})
export class KonyhaComponent {
  interval:any;
  osszetevok:Osszetevo[]=[];

  constructor(private readonly chr:ChangeDetectorRef) {
    console.log("ohhhh im constructing it");
  }

  ngOnInit() {
    this.interval = setInterval(() => {
      console.log("Blub blub blub blub");
    }, 1000);
     this.osszetevok = [ 
      { id: 1, nev: 'békaszem', varazsero: 25, titkositott: true }, 
      { id: 2, nev: 'denevérszárny', varazsero: 55, titkositott: true }, 
      { id: 3, nev: 'sárkányvér', varazsero: 92, titkositott: false }, 
      { id: 4, nev: 'mandragóragyökér', varazsero: 78, titkositott: true }, 
      { id: 5, nev: 'főnixpehely', varazsero: 88, titkositott: false }, 
      { id: 6, nev: 'pókláb', varazsero: 15, titkositott: false } 
    ]; 
  }

  ngOnDestroy() {
    this.interval.clearInterval();
  }
}
