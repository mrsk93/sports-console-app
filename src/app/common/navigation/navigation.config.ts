import { NavigationIconName } from '../models/icon.model';

export interface NavigationItem {
  readonly label: string;
  readonly route: string;
  readonly icon: NavigationIconName;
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
        icon: 'professional_dashboard',
        placeholderDescription: 'The console dashboard will be added in a later task.',
      },
      {
        label: 'Users',
        route: '/users',
        icon: 'users',
        placeholderDescription: 'User management will be added in a later task.',
      },
      {
        label: 'Registrations',
        route: '/registrations',
        icon: 'megaphone',
        placeholderDescription: 'Registration management will be added in a later task.',
      },
      {
        label: 'Reporting',
        route: '/reporting',
        icon: 'report',
        placeholderDescription: 'Reporting will be added in a later task.',
      },
      {
        label: 'Restricted Devices',
        route: '/restricted-devices',
        icon: 'no_flash',
        placeholderDescription: 'Restricted device management will be added in a later task.',
      },
      {
        label: 'Restricted Words',
        route: '/restricted-words',
        icon: 'restricted_words',
        placeholderDescription: 'Restricted word management will be added in a later task.',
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
        label: 'Athlete Blog Requests',
        route: '/athlete-blog-requests',
        icon: 'featured',
        placeholderDescription: 'Athlete blog requests will be added in a later task.',
      },
      {
        label: 'Referrals',
        route: '/referrals',
        icon: 'referral',
        placeholderDescription: 'Referral management will be added in a later task.',
      },
      {
        label: 'Sports',
        route: '/sports',
        icon: 'sports',
        placeholderDescription: 'Sport management will be added in a later task.',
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
        placeholderDescription: 'Payment management will be added in a later task.',
      },
      {
        label: 'Payouts',
        route: '/payouts',
        icon: 'task_complete',
        placeholderDescription: 'Payout management will be added in a later task.',
      },
      {
        label: 'Financial Reports',
        route: '/financial-reports',
        icon: 'report',
        placeholderDescription: 'Financial reporting will be added in a later task.',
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
        placeholderDescription: 'System settings will be added in a later task.',
      },
      {
        label: 'Organisation',
        route: '/organisation',
        icon: 'organisation',
        placeholderDescription: 'Organisation management will be added in a later task.',
      },
      {
        label: 'Governance',
        route: '/governance',
        icon: 'governing',
        placeholderDescription: 'Governance tools will be added in a later task.',
      },
    ],
  },
];

export const navigationItems: readonly NavigationItem[] = navigationGroups.flatMap((group) => group.items);
