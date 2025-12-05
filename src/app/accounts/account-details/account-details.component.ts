import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { AccountsService } from '../accounts.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-account-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './account-details.component.html',
  styleUrl: './account-details.component.scss',
})
export class AccountDetailsComponent implements OnInit {
  
  account: any;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private accountsService: AccountsService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.accountsService.getAccountDetails(id).subscribe({
      next: (res) => {
        this.account = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  depositMoney() {
    const accountId = this.account?.id;
    if (accountId) {
      this.router.navigate(['/accounts', accountId, 'deposit']);
    } else {
      this.router.navigate(['/accounts/deposit']);
    }
  }
}
