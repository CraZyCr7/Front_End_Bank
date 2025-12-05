import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { LoginRequest, AuthResponse, RegisterRequest } from './models/auth.models';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

const TOKEN_KEY = 'BANKAPP_TOKEN';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(payload: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, payload)
      .pipe(
        tap(res => {
          if (res?.token) localStorage.setItem(TOKEN_KEY, res.token);
        })
      );
  }

  register(payload: RegisterRequest): Observable<any> {
    // backend may return 201 with message or created user — accept any response
    return this.http.post(`${environment.apiUrl}/auth/register`, payload);
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
  }

  setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
  getUsernameFromToken(): string | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      const parts = token.split('.');
      if (parts.length < 2) return null;
      const payload = parts[1];
      const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      const obj = JSON.parse(decoded);
      // common claim for username is `sub` or `username` — check which your backend uses
      return obj.sub ?? obj.username ?? null;
    } catch (e) {
      return null;
    }
  }
}
