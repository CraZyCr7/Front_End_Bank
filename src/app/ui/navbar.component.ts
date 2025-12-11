import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  // Use a signal so template updates when token changes (small convenience)
  username = signal<string | null>(null);
  dropdownOpen = false;

  constructor(private auth: AuthService, private router: Router) {
    this.refresh();
  }

  refresh() {
    this.username.set(this.auth.getUsernameFromToken());
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  logout() {
    this.dropdownOpen = false;
    this.auth.logout();
    this.username.set(null);
    this.router.navigate(['/auth/login']);
  }
}
