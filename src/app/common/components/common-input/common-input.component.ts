import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  OnInit,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  NgControl,
  ValidationErrors,
  Validator,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

type CommonInputType = 'text' | 'email' | 'password' | 'search';
type CommonInputVariant = 'filled' | 'compact';

interface ControlState {
  errors: ValidationErrors | null;
  invalid: boolean;
  touched: boolean;
}

let nextInputId = 0;

@Component({
  selector: 'app-common-input',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => CommonInputComponent), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => CommonInputComponent), multi: true },
  ],
  templateUrl: './common-input.component.html',
  styleUrl: './common-input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommonInputComponent implements ControlValueAccessor, OnInit, Validator {
  readonly inputId = input<string | null>(null);
  readonly name = input<string | null>(null);
  readonly label = input<string | null>(null);
  readonly labelHidden = input(false);
  readonly hint = input<string | null>(null);
  readonly type = input<CommonInputType>('text');
  readonly variant = input<CommonInputVariant>('filled');
  readonly placeholder = input<string | null>(null);
  readonly autocomplete = input<string | null>(null);
  readonly required = input(false);
  readonly disabled = input(false);
  readonly showErrors = input(false);
  readonly errorMessage = input<string | null>(null);
  readonly requiredMessage = input('This field is required.');
  readonly emailMessage = input('Enter a valid email address.');
  readonly validationMessages = input<Record<string, string>>({});

  readonly valueChange = output<string>();
  readonly focused = output<void>();
  protected readonly value = signal('');
  protected readonly controlState = signal<ControlState>({ errors: null, invalid: false, touched: false });
  protected readonly nativeId = computed(() => this.inputId() ?? this.generatedId);
  protected readonly isDisabled = signal(false);
  protected readonly effectiveDisabled = computed(() => this.disabled() || this.isDisabled());
  protected readonly showValidationError = computed(
    () => this.controlState().invalid && (this.controlState().touched || this.showErrors())
  );
  protected readonly validationText = computed(() => {
    if (this.errorMessage()) {
      return this.errorMessage();
    }

    const errors = this.controlState().errors;
    if (!errors) {
      return null;
    }

    for (const key of Object.keys(errors)) {
      const customMessage = this.validationMessages()[key];
      if (customMessage) {
        return customMessage;
      }
    }

    if (errors['required']) {
      return this.requiredMessage();
    }

    if (errors['email']) {
      return this.emailMessage();
    }

    return 'Please enter a valid value.';
  });

  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private ngControl: NgControl | null = null;
  private readonly validatorChangeCallbacks: Array<() => void> = [];
  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;
  private readonly generatedId = `common-input-${++nextInputId}`;

  constructor() {
    effect(() => {
      this.required();
      this.type();
      this.validatorChangeCallbacks.forEach((callback) => callback());
      this.refreshControlState();
    });
  }

  ngOnInit(): void {
    this.ngControl = this.injector.get(NgControl, null, { self: true, optional: true });
    this.ngControl?.statusChanges
      ?.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.refreshControlState());
    this.ngControl?.valueChanges?.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.refreshControlState());
    this.refreshControlState();
  }

  validate(control: AbstractControl): ValidationErrors | null {
    const rawValue = control.value == null ? '' : String(control.value);

    if (this.required() && rawValue.trim().length === 0) {
      return { required: true };
    }

    if (this.type() === 'email' && rawValue.trim().length > 0 && !this.isEmail(rawValue)) {
      return { email: true };
    }

    return null;
  }

  registerOnValidatorChange(callback: () => void): void {
    this.validatorChangeCallbacks.push(callback);
  }

  writeValue(value: unknown): void {
    this.value.set(value == null ? '' : String(value));
    this.refreshControlState();
  }

  registerOnChange(callback: (value: string) => void): void {
    this.onChange = callback;
  }

  registerOnTouched(callback: () => void): void {
    this.onTouched = callback;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }

  protected onInput(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    this.value.set(target.value);
    this.onChange(target.value);
    this.valueChange.emit(target.value);
    this.refreshControlState();
  }

  protected onBlur(): void {
    this.onTouched();
    this.refreshControlState(true);
  }

  protected onFocus(): void {
    this.focused.emit();
  }

  private refreshControlState(touched = false): void {
    const control = this.ngControl?.control;
    this.controlState.set({
      errors: control?.errors ?? (this.required() && !this.value().trim() ? { required: true } : null),
      invalid: control?.invalid ?? (this.required() && !this.value().trim()),
      touched: touched || control?.touched || false,
    });
  }

  private isEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }
}
