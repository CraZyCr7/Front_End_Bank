import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/auth.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  isLoggedIn = false;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.checkAuthStatus();
    
    // Clear browser history to always start fresh
    window.history.replaceState(null, '', window.location.href);
    
    // If user is not logged in, redirect to home
    if (!this.isLoggedIn) {
      this.router.navigate(['/']);
    }
    
    // Check auth status on route changes (e.g., after login)
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.checkAuthStatus();
      });

    // Listen for storage changes (when user logs in/out in another tab)
    window.addEventListener('storage', () => {
      this.checkAuthStatus();
    });

    // Logout user when closing browser/tab
    window.addEventListener('beforeunload', () => {
      if (this.isLoggedIn) {
        this.auth.logout();
      }
    });
  }

  checkAuthStatus() {
    this.isLoggedIn = this.auth.isLoggedIn();
  }

  logout() {
    this.auth.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/']);
  }
}
