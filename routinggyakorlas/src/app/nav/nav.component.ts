import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  imports: [RouterLink],
  selector: 'app-nav',
  styleUrl: './nav.component.scss',
  templateUrl: './nav.component.html',
})
export class NavComponent {
  private readonly authService = inject(AuthService);
  private readonly chr = inject(ChangeDetectorRef);

  logout() {
    this.authService.logout();
    this.chr.detectChanges();
  }
}
