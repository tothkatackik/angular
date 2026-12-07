import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Bizonyitvany } from '../services/bizonyitvany';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-beszuras',
  styleUrl: './beszuras.component.scss',
  templateUrl: './beszuras.component.html',
})
export class BeszurasComponent {
  protected readonly http=inject(HttpClient);
  protected readonly bizService = inject(Bizonyitvany);
  protected readonly router = inject(Router);

  protected certificate_name=signal<string>("");
  protected serial_number=signal<number>(123456);
  protected issued_at=signal<Date>(new Date());

  insert() {
    this.bizService.addBizonyitvany({certificate_name: this.certificate_name(), serial_number: this.serial_number(),issued_at: this.issued_at()}).subscribe({
      next: ()=>{
        this.router.navigate([""])
      }
    });
  }
}
