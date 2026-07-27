import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { ConsoleIconComponent } from '../console-icon/console-icon.component';
import { navigationGroups } from '../../navigation/navigation.config';

@Component({
  selector: 'app-sidebar',
  imports: [ConsoleIconComponent, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  readonly collapsed = input(false);
  readonly collapsedChange = output<boolean>();
  protected readonly navigationGroups = navigationGroups;

  protected toggleCollapsed(): void {
    this.collapsedChange.emit(!this.collapsed());
  }
}
