import { Component, Input } from '@angular/core';
import { KonyhaComponent } from './konyha/konyha.component';

@Component({
  imports: [KonyhaComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  @Input() msg:string="";

  ezthogykell(message:string) {
    this.msg=message;
  }
}
