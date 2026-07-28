import { NavigationIconName } from '../models/icon.model';

export interface NavigationItem {
  readonly label: string;
  readonly route: string;
  readonly icon: NavigationIconName;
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
        icon: 'professional_dashboard',
      },
      {
        label: 'Users',
        route: '/users',
        icon: 'users',
      },
      {
        label: 'Registrations',
        route: '/registrations',
        icon: 'megaphone',
      },
      {
        label: 'Reporting',
        route: '/reporting',
        icon: 'report',
      },
      {
        label: 'Restricted Devices',
        route: '/restricted-devices',
        icon: 'no_flash',
      },
      {
        label: 'Restricted Words',
        route: '/restricted-words',
        icon: 'restricted_words',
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
      },
      {
        label: 'Videos',
        route: '/videos',
        icon: 'video',
      },
      {
        label: 'Athlete Blog Requests',
        route: '/athlete-blog-requests',
        icon: 'featured',
      },
      {
        label: 'Referrals',
        route: '/referrals',
        icon: 'referral',
      },
      {
        label: 'Sports',
        route: '/sports',
        icon: 'sports',
      },
    ],
  },
  {
    label: 'Finance',
    items: [
      {
        label: 'Payments',
        route: '/payments',
        icon: 'currency',
      },
      {
        label: 'Payouts',
        route: '/payouts',
        icon: 'task_complete',
      },
      {
        label: 'Financial Reports',
        route: '/financial-reports',
        icon: 'report',
      },
    ],
  },
  {
    label: 'System',
    items: [
      {
        label: 'Settings',
        route: '/settings',
        icon: 'settings',
      },
      {
        label: 'Organisation',
        route: '/organisation',
        icon: 'organisation',
      },
      {
        label: 'Governance',
        route: '/governance',
        icon: 'governing',
      },
    ],
  },
];

export const navigationItems: readonly NavigationItem[] = navigationGroups.flatMap((group) => group.items);
