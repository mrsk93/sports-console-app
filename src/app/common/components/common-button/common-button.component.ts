import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, output } from '@angular/core';

type CommonButtonType = 'button' | 'submit' | 'reset';
type CommonButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon';

@Component({
  selector: 'app-common-button',
  templateUrl: './common-button.component.html',
  styleUrl: './common-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommonButtonComponent {
  readonly variant = input<CommonButtonVariant>('primary');
  readonly type = input<CommonButtonType>('button');
  readonly disabled = input(false);
  readonly fullWidth = input(false);
  readonly ariaLabel = input<string | null>(null);
  readonly title = input<string | null>(null);
  readonly iconPlacement = input<'inline' | 'leading'>('inline');
  readonly loading = input(false);
  readonly isLoading = input(false);
  readonly clicked = output<void>();

  protected readonly busy = computed(() => this.loading() || this.isLoading());
  protected readonly isDisabled = computed(() => this.disabled() || this.busy());
  private readonly hostElement = inject(ElementRef<HTMLElement>);

  protected hasHostClass(className: string): boolean {
    return this.hostElement.nativeElement.classList.contains(className);
  }

  protected onClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    if (this.type() !== 'submit') {
      this.clicked.emit();
    }
  }
}
