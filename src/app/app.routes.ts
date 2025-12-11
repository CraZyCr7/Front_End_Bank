// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { authGuard } from './core/auth.guard';
import { AccountsListComponent } from './accounts/accounts-list/accounts-list.component';
import { AccountDetailsComponent } from './accounts/account-details/account-details.component';
import { OpenAccountComponent } from './accounts/open-account/open-account.component';
import { DepositComponent } from './accounts/deposit/deposit.component';
import { BeneficiariesListComponent } from './accounts/beneficiaries/beneficiaries-list/beneficiaries-list.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'auth/register', component: RegisterComponent },
  { path: 'auth/login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard]},
  { path: 'accounts', component: AccountsListComponent, canActivate: [authGuard] },
  { path: 'accounts/open', component: OpenAccountComponent, canActivate: [authGuard] },
  { path: 'accounts/deposit', component: DepositComponent, canActivate: [authGuard] },
  { path: 'accounts/beneficiaries', component: BeneficiariesListComponent, canActivate: [authGuard] },
  { path: 'accounts/:id', component: AccountDetailsComponent, canActivate: [authGuard] },
  // add protected routes below using authGuard when ready
];
