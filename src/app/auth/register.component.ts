// src/app/auth/register.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormControl, AbstractControl } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { Router, RouterLink } from '@angular/router';
import { RegisterRequest } from '../core/models/auth.models';   
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit, OnDestroy {
  form: FormGroup<{
    username: FormControl<string | null | undefined>;
    email: FormControl<string | null | undefined>;
    fullName: FormControl<string | null | undefined>;
    password: FormControl<string | null | undefined>;
    confirmPassword: FormControl<string | null | undefined>;
  }> = new FormGroup(
    {
      username: new FormControl<string | null | undefined>(null, [Validators.required, Validators.minLength(3)]),
      email: new FormControl<string | null | undefined>(null, [Validators.required, Validators.email]),
      fullName: new FormControl<string | null | undefined>(null),
      password: new FormControl<string | null | undefined>(null, [Validators.required, Validators.minLength(6)]),
      confirmPassword: new FormControl<string | null | undefined>(null, [Validators.required])
    },
    { validators: [this.passwordsMatch] }
  );

  loading = false;
  error: string | null = null;
  success: string | null = null;
  showPassword = false;
  showConfirmPassword = false;

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  carouselSlides = [
    {
      icon: '🏦',
      title: 'Secure Banking',
      description: 'Your data is protected with bank-grade encryption and multi-factor authentication.'
    },
    {
      icon: '💳',
      title: 'Digital Payments',
      description: 'Make instant payments, transfer money, and manage your cards all in one place.'
    },
    {
      icon: '📊',
      title: 'Track Your Finances',
      description: 'Get real-time insights into your spending, savings, and investment portfolio.'
    },
    {
      icon: '🚀',
      title: 'Quick Loan Approval',
      description: 'Apply for home loans, personal loans, and credit cards with instant eligibility checks.'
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

  passwordsMatch(group: AbstractControl) {
    const p = group.get('password')?.value as string | null | undefined;
    const c = group.get('confirmPassword')?.value as string | null | undefined;
    return p === c ? null : { passwordsMismatch: true };
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.error = null;
    this.success = null;

    const payload = {
      username: this.form.value.username,
      email: this.form.value.email,
      password: this.form.value.password,
      fullName: this.form.value.fullName
    };

    this.auth.register(payload as RegisterRequest).subscribe({
      next: () => {
        this.loading = false;
        this.success = 'Registration successful — please login.';
        // after short delay, redirect to login
        setTimeout(() => this.router.navigate(['/auth/login']), 1200);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || `Registration failed: ${err?.status || err?.message}`;
      }
    });
  }
}
