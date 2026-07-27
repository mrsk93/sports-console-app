import { provideLocationMocks } from '@angular/common/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';

describe('console shell', () => {
  function configureRouter(): void {
    TestBed.configureTestingModule({
      providers: [provideLocationMocks(), provideRouter(routes)],
    });
  }

  it('opens the dashboard with grouped navigation and page context', async () => {
    configureRouter();

    const harness = await RouterTestingHarness.create('/dashboard');
    const page = harness.fixture.nativeElement as HTMLElement;

    expect(page.querySelector('h1')?.textContent).toContain('Dashboard');
    expect(page.querySelector('nav[aria-label="Primary navigation"]')).not.toBeNull();
    expect(page.textContent).toContain('Match Management');
    expect(page.textContent).toContain('Publishing');
    expect(page.textContent).toContain('Finance');
    expect(page.textContent).toContain('System');
    expect(page.querySelector('a[aria-current="page"]')?.textContent).toContain('Dashboard');
  });

  it('navigates to a placeholder route and keeps collapsed navigation accessible', async () => {
    configureRouter();

    const harness = await RouterTestingHarness.create('/sports');
    const page = harness.fixture.nativeElement as HTMLElement;
    const collapseButton = page.querySelector('button[aria-label="Collapse sidebar"]') as HTMLButtonElement;

    expect(TestBed.inject(Router).url).toBe('/sports');
    expect(page.querySelector('h1')?.textContent).toContain('Sports');

    collapseButton.click();
    harness.fixture.detectChanges();

    expect(page.querySelector('.sidebar--collapsed')).not.toBeNull();
    expect(page.querySelector('a[aria-label="Sports"]')).not.toBeNull();
    expect(page.querySelector('button[aria-label="Expand sidebar"]')).not.toBeNull();
  });

  it('activates and cancels route-scoped search', async () => {
    configureRouter();

    const harness = await RouterTestingHarness.create('/dashboard');
    const page = harness.fixture.nativeElement as HTMLElement;
    const searchInput = page.querySelector('input[type="search"]') as HTMLInputElement;

    searchInput.dispatchEvent(new Event('focus'));
    searchInput.value = 'Writing';
    searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    harness.fixture.detectChanges();

    expect(page.querySelector('.header__search button')?.textContent).toContain('Cancel');
    expect(searchInput.value).toBe('Writing');

    (page.querySelector('.header__search button') as HTMLButtonElement).click();
    harness.fixture.detectChanges();

    expect(page.querySelector('.header__search button')).toBeNull();
    expect(searchInput.value).toBe('');
  });
});
