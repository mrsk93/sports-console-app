import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';

import { HeaderComponent } from '../common/components/header/header.component';
import { SidebarComponent } from '../common/components/sidebar/sidebar.component';
import { ConsoleSearchService } from '../common/services/console-search.service';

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
  private readonly search = inject(ConsoleSearchService);
  protected readonly isSidebarCollapsed = signal(false);
  protected readonly pageTitle = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.resolvePageTitle())
    ),
    { initialValue: this.resolvePageTitle() }
  );

  protected onSidebarCollapsedChange(collapsed: boolean): void {
    this.isSidebarCollapsed.set(collapsed);
  }

  private resolvePageTitle(): string {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }

    this.search.reset();
    return (route.data['title'] as string | undefined) ?? 'Dashboard';
  }
}
