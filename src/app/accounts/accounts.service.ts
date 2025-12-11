import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AccountsService {

  constructor(private http: HttpClient) {}

  getMyAccounts(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/accounts/my`);
  }

  getAccountDetails(id: number): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}/accounts/${id}`);
  }

  openAccount(accountType: string, initialDeposit: number) {
    return this.http.post(`${environment.apiUrl}/accounts/open`, {
      accountType: accountType,
      initialDeposit: initialDeposit
    });
  }

  depositByAccountNumber(accountNumber: string, amount: number, narration?: string) {
    const payload = {
      toAccountNumber: accountNumber,
      amount: amount,
      ...(narration && { narration: narration })
    };
    
    return this.http.post<any>(`${environment.apiUrl}/accounts/deposit`, payload);
  }
}
