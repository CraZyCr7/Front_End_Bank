import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountsService } from '../accounts.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accounts-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './accounts-list.component.html',
  styleUrls: ['./accounts-list.component.scss']
})
export class AccountsListComponent implements OnInit {

  accounts: any[] = [];
  loading = true;

  constructor(private accountsService: AccountsService) {}

  ngOnInit(): void {
    this.accountsService.getMyAccounts().subscribe({
      next: (res) => {
        this.accounts = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
