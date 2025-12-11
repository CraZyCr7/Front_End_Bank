import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BeneficiaryService {

  constructor(private http: HttpClient) {}

  addBeneficiary(data: any) {
    return this.http.post(`${environment.apiUrl}/beneficiaries`, data);
  }

  listMyBeneficiaries() {
    return this.http.get(`${environment.apiUrl}/beneficiaries/my`);
  }

  getOne(id: number) {
    return this.http.get(`${environment.apiUrl}/beneficiaries/${id}`);
  }

  delete(id: number) {
    return this.http.delete(`${environment.apiUrl}/beneficiaries/${id}`);
  }

  verify(accountNumber: string) {
    return this.http.get(`${environment.apiUrl}/beneficiaries/verify?accountNumber=${accountNumber}`);
  }
}
