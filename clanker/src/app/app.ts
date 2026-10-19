import { Component, signal } from '@angular/core';
import { KeeboComponent } from './keebo/keebo.component';

@Component({
  imports: [KeeboComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  kapcs:boolean = true;
  etetes:number=0;

  gombFelirat() {
    this.kapcs = !this.kapcs;
  }

  etet() {
    this.etetes++;
  }
}
