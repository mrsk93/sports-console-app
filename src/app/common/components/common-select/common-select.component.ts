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

type CommonSelectVariant = 'filled' | 'compact';

interface ControlState {
  errors: ValidationErrors | null;
  invalid: boolean;
  touched: boolean;
}

let nextSelectId = 0;

@Component({
  selector: 'app-common-select',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => CommonSelectComponent), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => CommonSelectComponent), multi: true },
  ],
  templateUrl: './common-select.component.html',
  styleUrl: './common-select.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommonSelectComponent implements ControlValueAccessor, OnInit, Validator {
  readonly selectId = input<string | null>(null);
  readonly name = input<string | null>(null);
  readonly label = input<string | null>(null);
  readonly labelHidden = input(false);
  readonly hint = input<string | null>(null);
  readonly variant = input<CommonSelectVariant>('filled');
  readonly required = input(false);
  readonly disabled = input(false);
  readonly showErrors = input(false);
  readonly errorMessage = input<string | null>(null);
  readonly requiredMessage = input('This field is required.');
  readonly validationMessages = input<Record<string, string>>({});

  protected readonly value = signal('');
  protected readonly controlState = signal<ControlState>({ errors: null, invalid: false, touched: false });
  protected readonly isDisabled = signal(false);
  protected readonly effectiveDisabled = computed(() => this.disabled() || this.isDisabled());
  protected readonly nativeId = computed(() => this.selectId() ?? this.generatedId);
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

    return errors['required'] ? this.requiredMessage() : 'Please select a valid value.';
  });

  private readonly generatedId = `common-select-${++nextSelectId}`;
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);
  private ngControl: NgControl | null = null;
  private readonly validatorChangeCallbacks: Array<() => void> = [];
  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  constructor() {
    effect(() => {
      this.required();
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
    if (this.required() && (control.value == null || String(control.value).trim().length === 0)) {
      return { required: true };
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

  protected onChangeValue(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) {
      return;
    }

    this.value.set(target.value);
    this.onChange(target.value);
    this.refreshControlState();
  }

  protected onBlur(): void {
    this.onTouched();
    this.refreshControlState(true);
  }

  private refreshControlState(touched = false): void {
    const control = this.ngControl?.control;
    this.controlState.set({
      errors: control?.errors ?? (this.required() && !this.value() ? { required: true } : null),
      invalid: control?.invalid ?? (this.required() && !this.value()),
      touched: touched || control?.touched || false,
    });
  }
}
