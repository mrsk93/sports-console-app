import { Routes } from '@angular/router';

import { navigationItems } from './common/navigation/navigation.config';
import { authGuard } from './core/auth/guards/auth.guard';
import { ConsoleShellComponent } from './shell/console-shell.component';
import { PlaceholderPage } from './shell/placeholder-page.component';

const placeholderRoutes: Routes = navigationItems.map((item) => ({
  path: item.route.slice(1),
  component: PlaceholderPage,
  data: { title: item.label },
}));

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: '',
    loadChildren: () => import('./auth/auth.routes').then((module) => module.authRoutes),
  },
  {
    path: '',
    canActivate: [authGuard],
    component: ConsoleShellComponent,
    children: placeholderRoutes,
  },
  { path: '**', redirectTo: 'dashboard' },
];
