import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, AbstractControl } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { FormControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginRequest } from '../core/models/auth.models';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy {
  form: FormGroup<{
    username: FormControl<string | null | undefined>;
    password: FormControl<string | null | undefined>;
  }> = new FormGroup({
    username: new FormControl<string | null | undefined>(null, [Validators.required]),
    password: new FormControl<string | null | undefined>(null, [Validators.required])
  });

  loading = false;
  error: string | null = null;
  showPassword = false;

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  carouselSlides = [
    {
      icon: '🔐',
      title: 'Secure Access',
      description: 'Your account is protected with advanced security measures and encryption protocols.'
    },
    {
      icon: '💼',
      title: 'Manage Everything',
      description: 'Access all your accounts, loans, investments, and cards from one secure dashboard.'
    },
    {
      icon: '⚡',
      title: 'Instant Transactions',
      description: 'Transfer money, pay bills, and manage your finances instantly with real-time updates.'
    },
    {
      icon: '📱',
      title: 'Bank on the Go',
      description: 'Access your banking services anytime, anywhere with our mobile and web platforms.'
    }
  ];

  currentCarouselIndex = 0;
  private carouselTimer: any;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.startCarousel();
  }

  ngOnDestroy() {
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer);
    }
  }

  startCarousel() {
    this.carouselTimer = setInterval(() => {
      this.currentCarouselIndex = (this.currentCarouselIndex + 1) % this.carouselSlides.length;
    }, 4000);
  }

  setCarouselSlide(index: number) {
    this.currentCarouselIndex = index;
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer);
    }
    this.startCarousel();
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = null;
    this.auth.login(this.form.value as LoginRequest).subscribe({
      next: (response: any) => {
        this.loading = false;
        // Navigate to dashboard after successful login
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || `Login failed: ${err?.status || ''}`;
      }
    });
  }
}
