import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { Subject, catchError, finalize, from, of, switchMap, tap, throwError } from 'rxjs';

import { ConsoleIconComponent } from '../../common/components/console-icon/console-icon.component';
import { CommonButtonComponent } from '../../common/components/common-button/common-button.component';
import { CommonInputComponent } from '../../common/components/common-input/common-input.component';
import { AuthApiError, LoginRequest } from '../models/auth.model';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [CommonButtonComponent, CommonInputComponent, ConsoleIconComponent, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  private readonly authService = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly submitRequests$ = new Subject<LoginRequest>();

  protected readonly showEmailForm = signal(false);
  protected readonly hasSubmitted = signal(false);
  protected readonly isSubmitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected email = '';
  protected password = '';

  private readonly submitAction = toSignal(
    this.submitRequests$.pipe(
      tap(() => {
        this.errorMessage.set(null);
        this.isSubmitting.set(true);
      }),
      switchMap((credentials) =>
        this.authService.login$(credentials).pipe(
          switchMap(() => this.authService.loadCurrentUser$()),
          switchMap((user) =>
            user
              ? from(this.router.navigateByUrl(this.getReturnUrl()))
              : throwError(() => new Error('Unable to load your account. Please try again.'))
          ),
          catchError((error: unknown) => {
            this.errorMessage.set(this.formatError(error));
            return of(false);
          }),
          finalize(() => this.isSubmitting.set(false))
        )
      )
    ),
    { initialValue: null }
  );

  protected continueWithEmail(): void {
    this.showEmailForm.set(true);
    this.errorMessage.set(null);
  }

  protected goBack(): void {
    this.showEmailForm.set(false);
    this.hasSubmitted.set(false);
    this.errorMessage.set(null);
    this.email = '';
    this.password = '';
  }

  protected onSubmit(form: NgForm): void {
    if (this.isSubmitting()) {
      return;
    }

    this.hasSubmitted.set(true);
    this.errorMessage.set(null);

    if (!form.valid || !this.email.trim() || !this.password) {
      return;
    }

    this.submitRequests$.next({ email: this.email.trim(), password: this.password });
  }

  protected showEmailError(form: NgForm): boolean {
    const control = form.controls['email'];
    return !!control && control.invalid && (control.touched || this.hasSubmitted());
  }

  protected showPasswordError(form: NgForm): boolean {
    const control = form.controls['password'];
    return !!control && control.invalid && (control.touched || this.hasSubmitted());
  }

  private getReturnUrl(): string {
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');

    if (returnUrl?.startsWith('/') && !returnUrl.startsWith('//') && !returnUrl.startsWith('/login')) {
      return returnUrl;
    }

    return '/dashboard';
  }

  private formatError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'Unable to connect. Check your connection and try again.';
      }

      const response = error.error as AuthApiError | null;
      if (response && typeof response === 'object') {
        return response.message ?? response.error ?? 'Sign in failed. Please try again.';
      }
    }

    if (error instanceof Error) {
      return error.message;
    }

    return 'Sign in failed. Please try again.';
  }
}
