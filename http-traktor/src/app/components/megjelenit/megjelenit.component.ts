import { Component, signal, OnInit, inject } from '@angular/core';
import { TraktorService } from '../../services/traktor-service';
import { Traktor } from '../../models/traktor.model';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-megjelenit',
  styleUrl: './megjelenit.component.scss',
  templateUrl: './megjelenit.component.html',
})
export class MegjelenitComponent implements OnInit {
  protected readonly traktorService = inject(TraktorService);
  protected readonly traktorok = signal<Traktor[]>([]);
  protected readonly router = inject(Router);

  ngOnInit():void {
    this.betoltes();
  }

  betoltes():void {
    this.traktorService.traktorok().subscribe({
      next: (data) => this.traktorok.set
    });
    console.log(this.traktorok())
  }

  traktorTorles(id: number) {
    this.traktorService.traktorTorles(id).subscribe({
      next: () => this.betoltes()
    });
  }

  traktorModosit(id: number):void {
    this.router.navigate([`modosit/${id}`])
  }
}
