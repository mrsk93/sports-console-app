import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, defer, of, tap } from 'rxjs';

import { apiConfig } from '../../api/api-config';
import { AUTH_LOGIN_PATH, AUTH_ME_PATH } from '../../../auth/constants/auth.constants';
import { AuthUser, LoginRequest, LoginResponse } from '../../../auth/models/auth.model';
import { AuthTokenStore } from './auth-token.store';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly tokenStore = inject(AuthTokenStore);

  readonly currentUser = signal<AuthUser | null>(null);
  readonly isAuthenticated = computed(() => this.tokenStore.token() !== null);

  login$(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${apiConfig.apiUrl}${AUTH_LOGIN_PATH}`, credentials).pipe(
      tap((response) => {
        this.tokenStore.set(response.token);
        this.currentUser.set(null);
      })
    );
  }

  loadCurrentUser$(): Observable<AuthUser | null> {
    return defer(() => {
      if (!this.tokenStore.get()) {
        return of(null);
      }

      return this.http.get<AuthUser>(`${apiConfig.apiUrl}${AUTH_ME_PATH}`);
    }).pipe(
      tap((user) => this.currentUser.set(user)),
      catchError(() => {
        this.clearSession();
        return of(null);
      })
    );
  }

  clearSession(): void {
    this.tokenStore.clear();
    this.currentUser.set(null);
  }

  logout(): void {
    this.clearSession();
    void this.router.navigateByUrl('/login');
  }
}
