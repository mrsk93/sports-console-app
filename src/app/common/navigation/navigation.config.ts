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
  | 'menu';

export interface NavigationItem {
  readonly label: string;
  readonly route: string;
  readonly icon: NavigationIcon;
}

export interface NavigationGroup {
  readonly label: string;
  readonly items: readonly NavigationItem[];
}

export const navigationGroups: readonly NavigationGroup[] = [
  {
    label: 'Match Management',
    items: [
      { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
      { label: 'Sports', route: '/sports', icon: 'sports' },
      { label: 'Matches', route: '/matches', icon: 'matches' },
      { label: 'Decisions', route: '/decisions', icon: 'decisions' },
      { label: 'Restricted Views', route: '/restricted-views', icon: 'restricted' },
    ],
  },
  {
    label: 'Publishing',
    items: [
      { label: 'Verifications', route: '/verifications', icon: 'verification' },
      { label: 'Videos', route: '/videos', icon: 'video' },
      { label: 'Athlete Bug Requests', route: '/athlete-bug-requests', icon: 'report' },
      { label: 'Reports', route: '/reports', icon: 'report' },
    ],
  },
  {
    label: 'Finance',
    items: [{ label: 'Finance', route: '/finance', icon: 'finance' }],
  },
  {
    label: 'System',
    items: [
      { label: 'Users', route: '/users', icon: 'users' },
      { label: 'Governing Bodies', route: '/governing-bodies', icon: 'governing' },
      { label: 'Organisations', route: '/organisations', icon: 'organisation' },
      { label: 'Settings', route: '/settings', icon: 'settings' },
    ],
  },
];
