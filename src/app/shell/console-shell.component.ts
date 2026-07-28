import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

import { HeaderComponent } from '../common/components/header/header.component';
import { SidebarComponent } from '../common/components/sidebar/sidebar.component';
import { ConsoleSearchService } from '../common/services/console-search.service';
import { AuthService } from '../core/auth/services/auth.service';

@Component({
  selector: 'app-console-shell',
  providers: [ConsoleSearchService],
  imports: [HeaderComponent, RouterOutlet, SidebarComponent],
  templateUrl: './console-shell.component.html',
  styleUrl: './console-shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsoleShellComponent {
  private readonly router = inject(Router);
  protected readonly authService = inject(AuthService);
  private readonly search = inject(ConsoleSearchService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly isSidebarCollapsed = signal(false);

  constructor() {
    this.search.reset();
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => this.search.reset());
  }

  protected onSidebarCollapsedChange(collapsed: boolean): void {
    this.isSidebarCollapsed.set(collapsed);
  }

  protected onSignOut(): void {
    this.authService.logout();
  }
}
