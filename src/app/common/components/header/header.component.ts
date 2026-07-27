import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { ConsoleIconComponent } from '../console-icon/console-icon.component';
import { ConsoleSearchService } from '../../services/console-search.service';

@Component({
  selector: 'app-console-header',
  imports: [ConsoleIconComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly title = input.required<string>();
  protected readonly search = inject(ConsoleSearchService);

  protected onSearchInput(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      this.search.updateQuery(target.value);
    }
  }

  protected activateSearch(): void {
    this.search.activate();
  }

  protected cancelSearch(): void {
    this.search.reset();
  }
}
