import { Routes } from '@angular/router';

import { ConsoleShellComponent } from './shell/console-shell.component';
import { PlaceholderPageComponent } from './shell/placeholder-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: '',
    component: ConsoleShellComponent,
    children: [
      {
        path: 'dashboard',
        component: PlaceholderPageComponent,
        data: { title: 'Dashboard', description: 'The console dashboard will be added in a later task.' },
      },
      {
        path: 'sports',
        component: PlaceholderPageComponent,
        data: { title: 'Sports', description: 'Sport management will be added in a later task.' },
      },
      {
        path: 'matches',
        component: PlaceholderPageComponent,
        data: { title: 'Matches', description: 'Match management will be added in a later task.' },
      },
      {
        path: 'decisions',
        component: PlaceholderPageComponent,
        data: { title: 'Decisions', description: 'Decision management will be added in a later task.' },
      },
      {
        path: 'restricted-views',
        component: PlaceholderPageComponent,
        data: { title: 'Restricted Views', description: 'Restricted views will be added in a later task.' },
      },
      {
        path: 'verifications',
        component: PlaceholderPageComponent,
        data: { title: 'Verifications', description: 'Verification workflows will be added in a later task.' },
      },
      {
        path: 'videos',
        component: PlaceholderPageComponent,
        data: { title: 'Videos', description: 'Video management will be added in a later task.' },
      },
      {
        path: 'athlete-bug-requests',
        component: PlaceholderPageComponent,
        data: { title: 'Athlete Bug Requests', description: 'Athlete bug requests will be added in a later task.' },
      },
      {
        path: 'reports',
        component: PlaceholderPageComponent,
        data: { title: 'Reports', description: 'Reports will be added in a later task.' },
      },
      {
        path: 'finance',
        component: PlaceholderPageComponent,
        data: { title: 'Finance', description: 'Finance workflows will be added in a later task.' },
      },
      {
        path: 'users',
        component: PlaceholderPageComponent,
        data: { title: 'Users', description: 'User management will be added in a later task.' },
      },
      {
        path: 'governing-bodies',
        component: PlaceholderPageComponent,
        data: { title: 'Governing Bodies', description: 'Governing body management will be added in a later task.' },
      },
      {
        path: 'organisations',
        component: PlaceholderPageComponent,
        data: { title: 'Organisations', description: 'Organisation management will be added in a later task.' },
      },
      {
        path: 'settings',
        component: PlaceholderPageComponent,
        data: { title: 'Settings', description: 'System settings will be added in a later task.' },
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
