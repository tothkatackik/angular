import { Component, inject, OnInit, signal } from '@angular/core';
import { Bizi } from '../models/bizonyitvany.model';
import { Bizonyitvany } from '../services/bizonyitvany';

@Component({
  imports: [],
  selector: 'app-tablazat',
  styleUrl: './tablazat.component.scss',
  templateUrl: './tablazat.component.html',
})
export class TablazatComponent implements OnInit {
  protected readonly bizonyitvanyok = signal<Bizi[]>([]);
  protected readonly biziService = inject(Bizonyitvany);

  ngOnInit():void {
    this.getAllBizonyitvany();
  }

  protected getAllBizonyitvany() {
    this.biziService.getAll().subscribe({
      next: (data)=>this.bizonyitvanyok.set(data)
    });
  }

  protected deleteBizonyitvany(id:number) {
    this.biziService.delete(id).subscribe({
      next: ()=>this.getAllBizonyitvany()
    });
  }
}
