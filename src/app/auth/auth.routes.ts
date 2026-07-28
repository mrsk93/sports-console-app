import { Routes } from '@angular/router';

import { guestGuard } from '../core/auth/guards/guest.guard';

export const authRoutes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./login/login.component').then((module) => module.LoginPage),
  },
];
