import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TraktorService } from './services/traktor-service';
import { Traktor } from './models/traktor.model';
import { NavigateComponent } from './components/navigate/navigate.component';

@Component({
  imports: [NavigateComponent, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  
}
