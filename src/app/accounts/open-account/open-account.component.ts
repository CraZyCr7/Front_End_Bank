import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountsService } from '../accounts.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-open-account',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './open-account.component.html',
  styleUrls: ['./open-account.component.scss']
})
export class OpenAccountComponent {
    form = new FormGroup<{
    accountType: FormControl<string | null | undefined>;    
    initialDeposit: FormControl<number | null | undefined>;
  }>({
    accountType: new FormControl<string | null | undefined>('SAVINGS', [Validators.required]),
    initialDeposit: new FormControl<number | null | undefined>(null, [Validators.required, Validators.min(100)])
  });

  loading = false;
  error: string | null = null;
  success: string | null = null;

  constructor(              
    private accountsService: AccountsService,
    private router: Router
  ) {}

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = null;
    this.success = null;

    const accountType = this.form.value.accountType ?? 'SAVINGS';
    const initialDeposit = Number(this.form.value.initialDeposit);

    if (!initialDeposit || initialDeposit < 100) {
      this.loading = false;
      this.error = 'Initial deposit must be at least ₹100';
      return;
    }

    console.log('Opening account with:', { accountType, initialDeposit });

    this.accountsService.openAccount(accountType, initialDeposit).subscribe({
      next: (res) => {
        this.loading = false;
        console.log('Account opened successfully:', res);
        this.success = 'Account opened successfully.';
        // optional: show created account number returned by API
        // const acctNo = res?.accountNumber;
        // this.success = `Account ${acctNo} opened successfully.`;

        // after short delay navigate back to list
        setTimeout(() => this.router.navigate(['/accounts']), 900);
      },
      error: (err) => {
        this.loading = false;
        console.error('Error opening account:', err);
        // Show more detailed error message
        const errorMessage = err?.error?.message || 
                            err?.error?.error || 
                            err?.message || 
                            `Failed to open account${err?.status ? ` (Status: ${err.status})` : ''}`;
        this.error = errorMessage;
      }
    });
  }

  cancel() {
    this.router.navigate(['/accounts']);
  }
}
