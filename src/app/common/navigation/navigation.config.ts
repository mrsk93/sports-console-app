export type NavigationIcon =
  | 'dashboard'
  | 'sports'
  | 'matches'
  | 'decisions'
  | 'restricted'
  | 'verification'
  | 'video'
  | 'report'
  | 'finance'
  | 'users'
  | 'governing'
  | 'organisation'
  | 'settings'
  | 'menu'
  | 'search';

export interface NavigationItem {
  readonly label: string;
  readonly route: string;
  readonly icon: NavigationIcon;
  readonly placeholderDescription: string;
}

export interface NavigationGroup {
  readonly label: string;
  readonly items: readonly NavigationItem[];
}

export const navigationGroups: readonly NavigationGroup[] = [
  {
    label: 'Match Management',
    items: [
      {
        label: 'Dashboard',
        route: '/dashboard',
        icon: 'dashboard',
        placeholderDescription: 'The console dashboard will be added in a later task.',
      },
      {
        label: 'Sports',
        route: '/sports',
        icon: 'sports',
        placeholderDescription: 'Sport management will be added in a later task.',
      },
      {
        label: 'Matches',
        route: '/matches',
        icon: 'matches',
        placeholderDescription: 'Match management will be added in a later task.',
      },
      {
        label: 'Decisions',
        route: '/decisions',
        icon: 'decisions',
        placeholderDescription: 'Decision management will be added in a later task.',
      },
      {
        label: 'Restricted Views',
        route: '/restricted-views',
        icon: 'restricted',
        placeholderDescription: 'Restricted views will be added in a later task.',
      },
    ],
  },
  {
    label: 'Publishing',
    items: [
      {
        label: 'Verifications',
        route: '/verifications',
        icon: 'verification',
        placeholderDescription: 'Verification workflows will be added in a later task.',
      },
      {
        label: 'Videos',
        route: '/videos',
        icon: 'video',
        placeholderDescription: 'Video management will be added in a later task.',
      },
      {
        label: 'Athlete Bug Requests',
        route: '/athlete-bug-requests',
        icon: 'report',
        placeholderDescription: 'Athlete bug requests will be added in a later task.',
      },
      {
        label: 'Reports',
        route: '/reports',
        icon: 'report',
        placeholderDescription: 'Reports will be added in a later task.',
      },
    ],
  },
  {
    label: 'Finance',
    items: [
      {
        label: 'Finance',
        route: '/finance',
        icon: 'finance',
        placeholderDescription: 'Finance workflows will be added in a later task.',
      },
    ],
  },
  {
    label: 'System',
    items: [
      {
        label: 'Users',
        route: '/users',
        icon: 'users',
        placeholderDescription: 'User management will be added in a later task.',
      },
      {
        label: 'Governing Bodies',
        route: '/governing-bodies',
        icon: 'governing',
        placeholderDescription: 'Governing body management will be added in a later task.',
      },
      {
        label: 'Organisations',
        route: '/organisations',
        icon: 'organisation',
        placeholderDescription: 'Organisation management will be added in a later task.',
      },
      {
        label: 'Settings',
        route: '/settings',
        icon: 'settings',
        placeholderDescription: 'System settings will be added in a later task.',
      },
    ],
  },
];

export const navigationItems: readonly NavigationItem[] = navigationGroups.flatMap((group) => group.items);
