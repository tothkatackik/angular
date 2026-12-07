import { Component, inject, signal } from '@angular/core';
import { TraktorService } from '../../services/traktor-service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-modosit',
  styleUrl: './modosit.component.scss',
  templateUrl: './modosit.component.html',
})
export class ModositComponent {
  protected readonly traktorService = inject(TraktorService);
  protected readonly router = inject(Router);

  vin = signal<string>("haha6753225");
  model = signal<string>("Rigojancsi");
  purchase_date = signal<string>("2026-06-07");


  beszur(){
    this.traktorService.beszur({vin: this.vin(), model: this.model(), purchase_date: new Date(this.purchase_date())}).subscribe({
      next: ()=>this.router.navigate(["megjelenit"])
    })
  }
}
