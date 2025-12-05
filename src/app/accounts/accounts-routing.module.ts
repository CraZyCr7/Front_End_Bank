import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountsListComponent } from './accounts-list/accounts-list.component';
import { AccountDetailsComponent } from './account-details/account-details.component';
import { OpenAccountComponent } from './open-account/open-account.component';

const routes: Routes = [
  { path: '', component: AccountsListComponent },
  { path: 'open', component: OpenAccountComponent },
  { path: ':id', component: AccountDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountsRoutingModule {}
