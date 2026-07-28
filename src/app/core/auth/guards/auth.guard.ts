import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map } from 'rxjs';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (_route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.currentUser()) {
    return true;
  }

  return authService
    .loadCurrentUser$()
    .pipe(map((user) => (user ? true : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } }))));
};
