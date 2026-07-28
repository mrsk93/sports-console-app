import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

import { AUTH_TOKEN_STORAGE_KEY } from '../../../auth/constants/auth.constants';

@Injectable({ providedIn: 'root' })
export class AuthTokenStore {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly tokenState = signal<string | null>(this.readStoredToken());

  readonly token = this.tokenState.asReadonly();

  get(): string | null {
    return this.tokenState();
  }

  set(token: string): void {
    try {
      this.getStorage()?.setItem(AUTH_TOKEN_STORAGE_KEY, token);
    } catch {
      // Keep the token in memory when browser storage is unavailable.
    }

    this.tokenState.set(token);
  }

  clear(): void {
    try {
      this.getStorage()?.removeItem(AUTH_TOKEN_STORAGE_KEY);
    } catch {
      // Continue clearing in-memory state when browser storage is unavailable.
    }

    this.tokenState.set(null);
  }

  private readStoredToken(): string | null {
    try {
      return this.getStorage()?.getItem(AUTH_TOKEN_STORAGE_KEY) ?? null;
    } catch {
      return null;
    }
  }

  private getStorage(): Storage | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    return sessionStorage;
  }
}
