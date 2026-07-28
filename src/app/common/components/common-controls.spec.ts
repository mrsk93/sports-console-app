import { Component, Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { CommonButtonComponent } from './common-button/common-button.component';
import { CommonInputComponent } from './common-input/common-input.component';
import { CommonSelectComponent } from './common-select/common-select.component';

@Component({
  selector: 'app-button-test-host',
  imports: [CommonButtonComponent],
  template: `
    <app-common-button variant="secondary" [fullWidth]="true" ariaLabel="Save changes" (clicked)="clicks = clicks + 1">
      <span class="projected-label">Save</span>
    </app-common-button>
  `,
})
class ButtonTestHost {
  clicks = 0;
}

@Component({
  selector: 'app-loading-button-test-host',
  imports: [CommonButtonComponent],
  template: '<app-common-button [loading]="true">Save</app-common-button>',
})
class LoadingButtonTestHost {}

@Component({
  selector: 'app-disabled-button-test-host',
  imports: [CommonButtonComponent],
  template: '<app-common-button [disabled]="true">Save</app-common-button>',
})
class DisabledButtonTestHost {}

@Component({
  selector: 'app-input-test-host',
  imports: [CommonInputComponent, ReactiveFormsModule],
  template: `
    <app-common-input
      inputId="email"
      [formControl]="control"
      label="Email"
      hint="We will never share it"
      type="email"
      [required]="true"
      [showErrors]="showErrors"
    />
  `,
})
class InputTestHost {
  readonly control = new FormControl('', { nonNullable: true });
  showErrors = false;
}

@Component({
  selector: 'app-select-test-host',
  imports: [CommonSelectComponent, ReactiveFormsModule],
  template: `
    <app-common-select inputId="sport" [formControl]="control" label="Sport" [required]="true">
      <option value="">Choose a sport</option>
      <option value="football">Football</option>
      <option value="cricket">Cricket</option>
    </app-common-select>
  `,
})
class SelectTestHost {
  readonly control = new FormControl('', { nonNullable: true });
}

describe('common form controls', () => {
  function create<T>(component: Type<T>): ComponentFixture<T> {
    const fixture = TestBed.createComponent(component);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ButtonTestHost, InputTestHost, SelectTestHost],
    });
  });

  it('projects button content and suppresses disabled/loading clicks', () => {
    const fixture = create(ButtonTestHost);
    const host = fixture.componentInstance;
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    expect(button.textContent).toContain('Save');
    expect(button.classList.contains('common-button--secondary')).toBe(true);
    expect(button.classList.contains('common-button--full-width')).toBe(true);
    expect(button.getAttribute('aria-label')).toBe('Save changes');

    button.click();
    expect(host.clicks).toBe(1);

    const loadingFixture = create(LoadingButtonTestHost);
    const loadingButton = loadingFixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(loadingButton.disabled).toBe(true);
    expect(loadingButton.getAttribute('aria-busy')).toBe('true');
    expect(loadingButton.querySelector('.common-button__spinner')).not.toBeNull();
    loadingButton.click();
    expect(host.clicks).toBe(1);

    const disabledFixture = create(DisabledButtonTestHost);
    const disabledButton = disabledFixture.nativeElement.querySelector('button') as HTMLButtonElement;
    disabledButton.click();
    expect(host.clicks).toBe(1);
  });

  it('integrates input values, validation, touched state, and disabled state', () => {
    const fixture = create(InputTestHost);
    const host = fixture.componentInstance;
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    expect(input.value).toBe('');
    expect(host.control.invalid).toBe(true);
    expect(fixture.nativeElement.querySelector('.common-input__message--error')).toBeNull();

    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(host.control.touched).toBe(true);
    expect(fixture.nativeElement.querySelector('.common-input__message--error')?.textContent).toContain(
      'This field is required.'
    );

    input.value = 'invalid-email';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    expect(host.control.value).toBe('invalid-email');
    expect(host.control.hasError('email')).toBe(true);

    host.control.setValue('admin@example.com');
    fixture.detectChanges();
    expect(input.value).toBe('admin@example.com');
    expect(host.control.valid).toBe(true);

    host.control.disable();
    fixture.detectChanges();
    expect(input.disabled).toBe(true);
  });

  it('projects select options and integrates native selection with forms', () => {
    const fixture = create(SelectTestHost);
    const host = fixture.componentInstance;
    const select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;

    expect(select.options).toHaveLength(3);
    expect(host.control.invalid).toBe(true);

    select.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.common-select__message--error')?.textContent).toContain(
      'This field is required.'
    );

    select.value = 'cricket';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();
    expect(host.control.value).toBe('cricket');
    expect(host.control.valid).toBe(true);

    host.control.disable();
    fixture.detectChanges();
    expect(select.disabled).toBe(true);
  });
});
