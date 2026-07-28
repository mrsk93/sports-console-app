import { provideLocationMocks } from '@angular/common/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { authInterceptor } from './core/auth/interceptors/auth.interceptor';
import { AuthService } from './core/auth/services/auth.service';

const authenticatedUser = {
  id: 'user-1',
  email: 'admin@buzzer.dev',
  name: 'Admin User',
  role: 'admin' as const,
};

describe('console shell', () => {
  function configureRouter(): void {
    TestBed.configureTestingModule({
      providers: [
        provideLocationMocks(),
        provideRouter(routes),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
  }

  async function createAuthenticatedHarness(url: string): Promise<RouterTestingHarness> {
    TestBed.inject(AuthService).currentUser.set(authenticatedUser);
    return RouterTestingHarness.create(url);
  }

  afterEach(() => {
    sessionStorage.clear();
    TestBed.inject(HttpTestingController).verify();
  });

  it('redirects unauthenticated navigation to login', async () => {
    configureRouter();

    const harness = await RouterTestingHarness.create('/dashboard');

    expect(TestBed.inject(Router).url).toContain('/login');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Log in to Buzzer Admin Console');
  });

  it('opens the dashboard with grouped navigation and a fixed section header', async () => {
    configureRouter();

    const harness = await createAuthenticatedHarness('/dashboard');
    const page = harness.fixture.nativeElement as HTMLElement;

    expect(page.querySelector('h1')?.textContent).toContain('Sport Management');
    expect(page.querySelector('nav[aria-label="Primary navigation"]')).not.toBeNull();
    expect(page.textContent).toContain('Match Management');
    expect(page.textContent).toContain('Publishing');
    expect(page.textContent).toContain('Registrations');
    expect(page.textContent).toContain('Restricted Words');
    expect(page.textContent).toContain('Athlete Blog Requests');
    expect(page.textContent).toContain('Referrals');
    expect(page.textContent).toContain('Finance');
    expect(page.textContent).toContain('System');
    expect(page.textContent).toContain('Placeholder Text');
    expect(page.querySelector('a[aria-current="page"]')?.textContent).toContain('Dashboard');
  });

  it('navigates to a placeholder route and keeps collapsed navigation accessible', async () => {
    configureRouter();

    const harness = await createAuthenticatedHarness('/sports');
    const page = harness.fixture.nativeElement as HTMLElement;
    const collapseButton = page.querySelector('button[aria-label="Collapse sidebar"]') as HTMLButtonElement;

    expect(TestBed.inject(Router).url).toBe('/sports');
    expect(page.querySelector('h1')?.textContent).toContain('Sport Management');

    collapseButton.click();
    harness.fixture.detectChanges();

    expect(page.querySelector('.sidebar--collapsed')).not.toBeNull();
    expect(page.querySelector('a[aria-label="Sports"]')).not.toBeNull();
    expect(page.querySelector('button[aria-label="Expand sidebar"]')).not.toBeNull();
  });

  it('toggles navigation groups independently', async () => {
    configureRouter();

    const harness = await createAuthenticatedHarness('/dashboard');
    const page = harness.fixture.nativeElement as HTMLElement;
    const contentHeader = Array.from(page.querySelectorAll('.sidebar__group-header')).find((header) =>
      header.textContent?.includes('Publishing')
    ) as HTMLButtonElement;

    expect(contentHeader.getAttribute('aria-expanded')).toBe('true');
    expect(contentHeader.querySelector('.sidebar__group-chevron img')?.getAttribute('src')).toContain(
      'ic_dropdown.svg'
    );

    contentHeader.click();
    harness.fixture.detectChanges();

    expect(contentHeader.getAttribute('aria-expanded')).toBe('false');
    expect(contentHeader.querySelector('.sidebar__group-chevron img')?.getAttribute('src')).toContain(
      'ic_dropdown_up.svg'
    );

    contentHeader.click();
    harness.fixture.detectChanges();

    expect(contentHeader.getAttribute('aria-expanded')).toBe('true');
    expect(contentHeader.querySelector('.sidebar__group-chevron img')?.getAttribute('src')).toContain(
      'ic_dropdown.svg'
    );
  });

  it('activates route-scoped search without a cancel control', async () => {
    configureRouter();

    const harness = await createAuthenticatedHarness('/dashboard');
    const page = harness.fixture.nativeElement as HTMLElement;
    const searchInput = page.querySelector('input[type="search"]') as HTMLInputElement;

    searchInput.dispatchEvent(new Event('focus'));
    searchInput.value = 'Writing';
    searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    harness.fixture.detectChanges();

    expect(page.querySelector('.header__search')?.classList.contains('header__search--active')).toBe(true);
    expect(page.querySelector('.header__search')?.classList.contains('header__search--focused')).toBe(true);
    expect(page.querySelector('.header__search button')).toBeNull();
    expect(searchInput.value).toBe('Writing');
  });
});
