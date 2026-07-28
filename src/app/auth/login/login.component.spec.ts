import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { apiConfig } from '../../core/api/api-config';
import { authInterceptor } from '../../core/auth/interceptors/auth.interceptor';
import { AuthUser } from '../models/auth.model';
import { AuthService } from '../../core/auth/services/auth.service';
import { routes } from '../../app.routes';

describe('LoginPage', () => {
  const user: AuthUser = {
    id: 'user-1',
    email: 'admin@buzzer.dev',
    name: 'Admin User',
    role: 'admin',
  };

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
  });

  afterEach(() => {
    sessionStorage.clear();
    TestBed.inject(HttpTestingController).verify();
  });

  it('renders the provider options and opens the email form', async () => {
    const harness = await RouterTestingHarness.create('/login');
    const page = harness.fixture.nativeElement as HTMLElement;

    expect(page.textContent).toContain('Log in with email');
    expect(page.querySelector('button[aria-label="Back to login options"]')).toBeNull();

    (page.querySelector('button.login-provider-button--primary') as HTMLButtonElement).click();
    harness.fixture.detectChanges();

    expect(page.querySelector('button[aria-label="Back to login options"]')).not.toBeNull();
    expect(page.querySelector('input[name="email"]')).not.toBeNull();
    expect(page.textContent).toContain('Use all caps, numbers and symbols');
  });

  it('shows client validation errors before submitting', async () => {
    const harness = await RouterTestingHarness.create('/login');
    const loginPage = harness.routeDebugElement?.componentInstance as {
      continueWithEmail(): void;
      onSubmit(form: { valid: boolean | null }): void;
      hasSubmitted(): boolean;
    };

    loginPage.continueWithEmail();
    harness.detectChanges();
    loginPage.onSubmit({ valid: false });
    expect(loginPage.hasSubmitted()).toBe(true);
    harness.detectChanges();

    expect(TestBed.inject(HttpTestingController).match(() => true)).toHaveLength(0);
  });

  it('logs in, loads the current user, and navigates to the dashboard', async () => {
    const harness = await RouterTestingHarness.create('/login');
    const loginPage = harness.routeDebugElement?.componentInstance as {
      continueWithEmail(): void;
      onSubmit(form: { valid: boolean }): void;
      email: string;
      password: string;
    };

    loginPage.continueWithEmail();
    harness.fixture.detectChanges();
    loginPage.email = user.email;
    loginPage.password = 'password';
    loginPage.onSubmit({ valid: true });

    const httpTesting = TestBed.inject(HttpTestingController);
    const loginRequest = httpTesting.expectOne(`${apiConfig.apiUrl}/auth/login`);
    loginRequest.flush({ token: 'test-token', user });
    const meRequest = httpTesting.expectOne(`${apiConfig.apiUrl}/auth/me`);
    expect(meRequest.request.headers.get('Authorization')).toBe('Bearer test-token');
    meRequest.flush(user);
    await harness.fixture.whenStable();

    expect(TestBed.inject(AuthService).currentUser()).toEqual(user);
    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });
});
