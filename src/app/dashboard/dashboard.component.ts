// src/app/dashboard/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { AccountsService } from '../accounts/accounts.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  username: string | null = null;
  totalBalance: number = 0;
  savingsBalance: number = 0;
  currentBalance: number = 0;
  monthlySpending: number = 0;
  accounts: any[] = [];
  loading: boolean = true;

  constructor(
    private auth: AuthService,
    private accountsService: AccountsService,
    private router: Router
  ) {
    this.username = auth.getUsernameFromToken();
  }

  ngOnInit() {
    this.loadAccountsData();
  }

  depositMoney() {
    this.router.navigate(['/accounts/deposit']);
  }

  openBeneficiaries() {
    this.router.navigate(['/accounts/beneficiaries']);
  }

  loadAccountsData() {
    this.accountsService.getMyAccounts().subscribe({
      next: (res) => {
        this.accounts = res;
        this.calculateBalances();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  calculateBalances() {
    this.totalBalance = 0;
    this.savingsBalance = 0;
    this.currentBalance = 0;

    // Calculate total balance and separate account types
    this.accounts.forEach(account => {
      this.totalBalance += account.balance;
      
      if (account.accountType && account.accountType.toLowerCase().includes('saving')) {
        this.savingsBalance += account.balance;
      } else if (account.accountType && account.accountType.toLowerCase().includes('current')) {
        this.currentBalance += account.balance;
      }
    });

    // Calculate monthly spending (15% of total balance as example)
    // In a real app, this would come from transaction history
    this.monthlySpending = Math.round(this.totalBalance * 0.15);
  }
}
