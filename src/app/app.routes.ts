import { Routes } from '@angular/router';

import { navigationItems } from './common/navigation/navigation.config';
import { ConsoleShellComponent } from './shell/console-shell.component';
import { PlaceholderPage } from './shell/placeholder-page.component';

const placeholderRoutes: Routes = navigationItems.map((item) => ({
  path: item.route.slice(1),
  component: PlaceholderPage,
  data: { title: item.label, description: item.placeholderDescription },
}));

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: '',
    component: ConsoleShellComponent,
    children: placeholderRoutes,
  },
  { path: '**', redirectTo: 'dashboard' },
];
