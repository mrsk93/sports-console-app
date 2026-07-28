import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AUTH_LOGIN_PATH, AUTH_ME_PATH } from '../../../auth/constants/auth.constants';
import {
  MOCK_AUTH_ACCOUNTS,
  MOCK_AUTH_CREDENTIALS,
  MOCK_AUTH_TOKEN,
  MOCK_AUTH_USER,
} from '../../../auth/constants/mock-auth.constants';
import { AuthUser, LoginResponse } from '../../../auth/models/auth.model';
import { MOCK_API_ENABLED } from '../../api/mock-api.token';
import { mockAuthApiInterceptor } from './mock-auth-api.interceptor';
import { AuthTokenStore } from '../services/auth-token.store';

describe('mockAuthApiInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: MOCK_API_ENABLED, useValue: true },
        provideHttpClient(withInterceptors([mockAuthApiInterceptor])),
        provideHttpClientTesting(),
      ],
    });

    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('returns a session for every seeded role', () => {
    for (const account of MOCK_AUTH_ACCOUNTS) {
      let responseToken = '';

      http.post<LoginResponse>(AUTH_LOGIN_PATH, account.credentials).subscribe((response) => {
        responseToken = response.token;
      });

      expect(responseToken).toBe(account.token);
    }
    expect(TestBed.inject(AuthTokenStore).get()).toBeNull();
  });

  it('rejects invalid hosted-build credentials without creating a network request', () => {
    let status = 0;

    http.post(AUTH_LOGIN_PATH, { email: 'wrong@example.com', password: 'wrong' }).subscribe({
      error: (error: { status: number }) => (status = error.status),
    });

    expect(status).toBe(401);
  });

  it('returns the matching seeded user for every role token', () => {
    for (const account of MOCK_AUTH_ACCOUNTS) {
      let responseRole = '';
      TestBed.inject(AuthTokenStore).set(account.token);

      http.get<AuthUser>(AUTH_ME_PATH).subscribe((response) => {
        responseRole = response.role;
      });

      expect(responseRole).toBe(account.user.role);
    }

    expect(MOCK_AUTH_TOKEN).toBe(MOCK_AUTH_ACCOUNTS[0].token);
    expect(MOCK_AUTH_USER).toEqual(MOCK_AUTH_ACCOUNTS[0].user);
    expect(MOCK_AUTH_CREDENTIALS).toEqual(MOCK_AUTH_ACCOUNTS[0].credentials);
  });
});
