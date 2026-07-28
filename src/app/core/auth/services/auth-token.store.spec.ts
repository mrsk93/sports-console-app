import { TestBed } from '@angular/core/testing';

import { AUTH_TOKEN_STORAGE_KEY } from '../../../auth/constants/auth.constants';
import { AuthTokenStore } from './auth-token.store';

describe('AuthTokenStore', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('persists and reads the token in session storage', () => {
    const store = TestBed.inject(AuthTokenStore);

    store.set('test-token');

    expect(store.get()).toBe('test-token');
    expect(sessionStorage.getItem(AUTH_TOKEN_STORAGE_KEY)).toBe('test-token');
  });

  it('initializes from the existing session', () => {
    sessionStorage.setItem(AUTH_TOKEN_STORAGE_KEY, 'restored-token');

    const store = TestBed.inject(AuthTokenStore);

    expect(store.get()).toBe('restored-token');
  });

  it('clears both browser and in-memory state', () => {
    const store = TestBed.inject(AuthTokenStore);
    store.set('test-token');

    store.clear();

    expect(store.get()).toBeNull();
    expect(sessionStorage.getItem(AUTH_TOKEN_STORAGE_KEY)).toBeNull();
  });
});
