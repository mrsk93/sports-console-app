import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { map } from 'rxjs';

import { AuthService } from '../services/auth.service';

export const guestGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    return true;
  }

  if (authService.currentUser()) {
    return router.createUrlTree(['/dashboard']);
  }

  return authService.loadCurrentUser$().pipe(map((user) => (user ? router.createUrlTree(['/dashboard']) : true)));
};
