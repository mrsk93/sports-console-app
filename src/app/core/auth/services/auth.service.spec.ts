import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { apiConfig } from '../../api/api-config';
import { AuthUser } from '../../../auth/models/auth.model';
import { AuthService } from './auth.service';
import { AuthTokenStore } from './auth-token.store';

describe('AuthService', () => {
  let authService: AuthService;
  let httpTesting: HttpTestingController;

  const user: AuthUser = {
    id: 'user-1',
    email: 'admin@buzzer.dev',
    name: 'Admin User',
    role: 'admin',
  };

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });

    authService = TestBed.inject(AuthService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('stores the login token and waits for the current-user request', () => {
    let responseToken = '';
    authService.login$({ email: user.email, password: 'password' }).subscribe((response) => {
      responseToken = response.token;
    });

    const request = httpTesting.expectOne(`${apiConfig.apiUrl}/auth/login`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ email: user.email, password: 'password' });
    request.flush({ token: 'test-token', user });

    expect(responseToken).toBe('test-token');
    expect(TestBed.inject(AuthTokenStore).get()).toBe('test-token');
    expect(authService.currentUser()).toBeNull();
  });

  it('loads and exposes the authenticated current user', () => {
    TestBed.inject(AuthTokenStore).set('test-token');
    let loadedUser: AuthUser | null = null;

    authService.loadCurrentUser$().subscribe((response) => {
      loadedUser = response;
    });

    const request = httpTesting.expectOne(`${apiConfig.apiUrl}/auth/me`);
    request.flush(user);

    expect(loadedUser).toEqual(user);
    expect(authService.currentUser()).toEqual(user);
  });

  it('clears the session when the current-user request fails', () => {
    TestBed.inject(AuthTokenStore).set('expired-token');

    authService.loadCurrentUser$().subscribe();

    const request = httpTesting.expectOne(`${apiConfig.apiUrl}/auth/me`);
    request.flush(
      { message: 'Missing or invalid authorization header', error: 'Unauthorized' },
      { status: 401, statusText: 'Unauthorized' }
    );

    expect(TestBed.inject(AuthTokenStore).get()).toBeNull();
    expect(authService.currentUser()).toBeNull();
  });
});
