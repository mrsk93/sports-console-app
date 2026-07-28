import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { MOCK_API_ENABLED } from './core/api/mock-api.token';
import { authInterceptor } from './core/auth/interceptors/auth.interceptor';
import { mockAuthApiInterceptor } from './core/auth/interceptors/mock-auth-api.interceptor';
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: MOCK_API_ENABLED, useValue: environment.useMockApi },
    provideHttpClient(withInterceptors([mockAuthApiInterceptor, authInterceptor])),
    provideRouter(routes),
  ],
};
