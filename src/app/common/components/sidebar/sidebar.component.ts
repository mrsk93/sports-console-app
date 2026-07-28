import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';

import { AuthUser } from '../../../auth/models/auth.model';
import { CommonButtonComponent } from '../common-button/common-button.component';
import { ConsoleIconComponent } from '../console-icon/console-icon.component';
import { navigationGroups } from '../../navigation/navigation.config';

@Component({
  selector: 'app-sidebar',
  imports: [CommonButtonComponent, ConsoleIconComponent, MatExpansionModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  readonly collapsed = input(false);
  readonly collapsedChange = output<boolean>();
  readonly user = input<AuthUser | null>(null);
  readonly signOut = output<void>();
  protected readonly navigationGroups = navigationGroups;
  protected readonly expandedGroups = signal(new Set(navigationGroups.map((group) => group.label)));

  protected toggleCollapsed(): void {
    if (!this.collapsed()) {
      this.expandedGroups.set(new Set(navigationGroups.map((group) => group.label)));
    }

    this.collapsedChange.emit(!this.collapsed());
  }

  protected isGroupExpanded(groupLabel: string): boolean {
    return this.expandedGroups().has(groupLabel);
  }

  protected setGroupExpanded(groupLabel: string, expanded: boolean): void {
    this.expandedGroups.update((groups) => {
      const nextGroups = new Set(groups);

      if (expanded) {
        nextGroups.add(groupLabel);
      } else {
        nextGroups.delete(groupLabel);
      }

      return nextGroups;
    });
  }

  protected groupId(groupLabel: string): string {
    return `sidebar-group-${groupLabel.toLowerCase().replaceAll(' ', '-')}`;
  }

  protected userInitial(): string {
    return this.user()?.name.trim().charAt(0).toUpperCase() || 'A';
  }
}
