import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountsListComponent } from './accounts-list/accounts-list.component';
import { AccountDetailsComponent } from './account-details/account-details.component';
import { OpenAccountComponent } from './open-account/open-account.component';
import { BeneficiaryAddComponent } from './beneficiaries/beneficiary-add/beneficiary-add.component';

const routes: Routes = [
  { path: '', component: AccountsListComponent },
  { path: 'open', component: OpenAccountComponent },
  { path: ':id', component: AccountDetailsComponent },
  {
  path: 'beneficiaries',
  children: [
    { path: 'add', component: BeneficiaryAddComponent }
  ]
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountsRoutingModule {}
