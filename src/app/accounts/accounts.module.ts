import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountsRoutingModule } from './accounts-routing.module';
import { DepositComponent } from './deposit/deposit.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AccountsRoutingModule,
    DepositComponent
  ],
  providers: []
})
export class AccountsModule {}
