import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AccountsService } from '../accounts.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-deposit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './deposit.component.html',
  styleUrls: ['./deposit.component.scss']
})
export class DepositComponent implements OnInit {
  form = new FormGroup<{
    selectedAccountId: FormControl<number | null | undefined>;
    accountNumber: FormControl<string | null | undefined>;
    amount: FormControl<number | null | undefined>;
    narration: FormControl<string | null | undefined>;
  }>({
    selectedAccountId: new FormControl<number | null | undefined>(null),
    accountNumber: new FormControl<string | null | undefined>(null),
    amount: new FormControl<number | null | undefined>(null, [Validators.required, Validators.min(1)]),
    narration: new FormControl<string | null | undefined>(null)
  });

  accounts: any[] = [];
  loadingAccounts = true;
  submitting = false;
  error: string | null = null;
  success: string | null = null;
  routeAccountId: number | null = null;

  constructor(
    private accountsService: AccountsService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // route param like /accounts/:id/deposit (optional)
    const idParam = this.route.snapshot.paramMap.get('id');
    this.routeAccountId = idParam ? Number(idParam) : null;

    this.accountsService.getMyAccounts().subscribe({
      next: (res) => {
        this.accounts = res || [];
        this.loadingAccounts = false;
        if (this.routeAccountId) {
          // set selectedAccountId if present
          const found = this.accounts.find(a => a.id === this.routeAccountId);
          if (found) {
            this.form.get('selectedAccountId')?.setValue(found.id);
            this.form.get('accountNumber')?.setValue(found.accountNumber);
          }
        }
      },
      error: (err) => {
        this.loadingAccounts = false;
        this.error = err?.error?.message || 'Failed to load accounts';
      }
    });
  }

  submit() {
    // If a dropdown selection exists, prefer that accountNumber; otherwise take typed accountNumber.
    let accountNumber = this.form.value.accountNumber?.trim();
    const selId = this.form.value.selectedAccountId;

    if (!accountNumber && selId) {
      const sel = this.accounts.find(a => a.id === Number(selId));
      accountNumber = sel?.accountNumber;
    }

    if (!accountNumber) {
      this.error = 'Please select an account or enter an account number.';
      return;
    }

    const amount = Number(this.form.value.amount);
    if (!amount || amount <= 0) {
      this.error = 'Enter a valid amount greater than zero.';
      return;
    }

    this.submitting = true;
    this.error = null;
    this.success = null;

    this.accountsService.depositByAccountNumber(accountNumber, amount, this.form.value.narration ?? undefined)
      .subscribe({
        next: (res) => {
          this.submitting = false;
          // backend should return message/newBalance etc.
          this.success = res?.message || 'Deposit successful';
          // refresh accounts list balances
          this.accountsService.getMyAccounts().subscribe({ next: (a) => this.accounts = a });
          // redirect to account details if we can find the id
          const updated = this.accounts.find(a => a.accountNumber === accountNumber);
          if (updated) {
            setTimeout(() => this.router.navigate(['/accounts', updated.id]), 800);
          } else {
            setTimeout(() => this.router.navigate(['/accounts']), 800);
          }
        },
        error: (err) => {
          this.submitting = false;
          let errorMsg = 'Failed to deposit';
          
          if (err?.status === 403) {
            errorMsg = 'Access denied. Please check your account and try again.';
          } else if (err?.status === 400) {
            errorMsg = err?.error?.message || 'Invalid deposit data. Please check your input.';
          } else if (err?.status === 404) {
            errorMsg = 'Deposit service not found. Please contact support.';
          } else if (err?.status === 401) {
            errorMsg = 'Your session has expired. Please log in again.';
          } else if (err?.status === 0) {
            errorMsg = 'Unable to connect to server. Please try again later.';
          } else if (err?.error?.message) {
            errorMsg = err.error.message;
          } else if (err?.statusText) {
            errorMsg = `Error: ${err.statusText}`;
          }
          
          this.error = errorMsg;
        }
      });
  }

  cancel() {
    if (this.routeAccountId) {
      this.router.navigate(['/accounts', this.routeAccountId]);
    } else {
      this.router.navigate(['/accounts']);
    }
  }
}
