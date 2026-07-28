import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { authInterceptor } from './auth.interceptor';
import { AuthTokenStore } from '../services/auth-token.store';

describe('authInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });

    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('attaches the bearer token to protected requests', () => {
    TestBed.inject(AuthTokenStore).set('test-token');

    http.get('/api/protected').subscribe();

    const request = httpTesting.expectOne('/api/protected');
    expect(request.request.headers.get('Authorization')).toBe('Bearer test-token');
    request.flush({ ok: true });
  });

  it('does not attach a stale token to the login request', () => {
    TestBed.inject(AuthTokenStore).set('stale-token');

    http.post('/api/auth/login', {}).subscribe();

    const request = httpTesting.expectOne('/api/auth/login');
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({ token: 'fresh-token', user: {} });
  });
});
