import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ConsoleIconComponent } from '../console-icon/console-icon.component';
import { CommonInputComponent } from '../common-input/common-input.component';
import { ConsoleSearchService } from '../../services/console-search.service';

@Component({
  selector: 'app-console-header',
  imports: [CommonInputComponent, ConsoleIconComponent, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly title = input.required<string>();
  protected readonly search = inject(ConsoleSearchService);
  protected readonly isSearchFocused = signal(false);

  protected onSearchInput(value: string): void {
    this.search.updateQuery(value);
  }

  protected onSearchFocus(): void {
    this.isSearchFocused.set(true);
    this.search.activate();
  }

  protected onSearchBlur(event: FocusEvent): void {
    const searchElement = event.currentTarget;
    const nextFocusedElement = event.relatedTarget;

    const focusRemainsInside =
      searchElement instanceof HTMLElement &&
      nextFocusedElement instanceof Node &&
      searchElement.contains(nextFocusedElement);

    if (!focusRemainsInside) {
      this.isSearchFocused.set(false);
    }
  }
}
