import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { of, throwError } from 'rxjs';

import { AUTH_LOGIN_PATH, AUTH_ME_PATH } from '../../../auth/constants/auth.constants';
import { MOCK_AUTH_ACCOUNTS } from '../../../auth/constants/mock-auth.constants';
import { LoginRequest, LoginResponse } from '../../../auth/models/auth.model';
import { MOCK_API_ENABLED } from '../../api/mock-api.token';
import { environment } from '../../../../environments/environment';
import { AuthTokenStore } from '../services/auth-token.store';

export const mockAuthApiInterceptor: HttpInterceptorFn = (request, next) => {
  const useMockApi = inject(MOCK_API_ENABLED, { optional: true }) ?? environment.useMockApi;

  if (!useMockApi) {
    return next(request);
  }

  const tokenStore = inject(AuthTokenStore);

  if (request.method === 'POST' && request.url.endsWith(AUTH_LOGIN_PATH)) {
    const credentials = request.body as LoginRequest | null;
    const account = MOCK_AUTH_ACCOUNTS.find(
      ({ credentials: seededCredentials }) =>
        seededCredentials.email === credentials?.email && seededCredentials.password === credentials?.password
    );

    if (!account) {
      return throwError(
        () =>
          new HttpErrorResponse({
            error: { message: 'Invalid email or password', error: 'Unauthorized' },
            status: 401,
            statusText: 'Unauthorized',
            url: request.url,
          })
      );
    }

    const response: LoginResponse = { token: account.token, user: account.user };
    return of(new HttpResponse({ status: 200, body: response, url: request.url }));
  }

  if (request.method === 'GET' && request.url.endsWith(AUTH_ME_PATH)) {
    const account = MOCK_AUTH_ACCOUNTS.find(({ token }) => token === tokenStore.get());

    if (!account) {
      return throwError(
        () =>
          new HttpErrorResponse({
            error: { message: 'Missing or invalid authorization header', error: 'Unauthorized' },
            status: 401,
            statusText: 'Unauthorized',
            url: request.url,
          })
      );
    }

    return of(new HttpResponse({ status: 200, body: account.user, url: request.url }));
  }

  return next(request);
};
