import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { AUTH_LOGIN_PATH } from '../../../auth/constants/auth.constants';
import { AuthService } from '../services/auth.service';
import { AuthTokenStore } from '../services/auth-token.store';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const tokenStore = inject(AuthTokenStore);
  const isLoginRequest = request.url.endsWith(AUTH_LOGIN_PATH);
  const token = tokenStore.get();
  const authenticatedRequest =
    token && !isLoginRequest ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : request;

  return next(authenticatedRequest).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && error.status === 401 && !isLoginRequest) {
        authService.clearSession();

        if (!router.url.startsWith('/login')) {
          void router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
        }
      }

      return throwError(() => error);
    })
  );
};
