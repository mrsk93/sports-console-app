export type ConsoleIconName =
  | 'buzzer_logo'
  | 'currency'
  | 'dropdown'
  | 'dropdown_up'
  | 'featured'
  | 'governing'
  | 'collapse'
  | 'megaphone'
  | 'no_flash'
  | 'organisation'
  | 'professional_dashboard'
  | 'report'
  | 'restricted_words'
  | 'referral'
  | 'search'
  | 'settings'
  | 'sports'
  | 'task_complete'
  | 'users'
  | 'verification'
  | 'video';

export type NavigationIconName = Exclude<
  ConsoleIconName,
  'buzzer_logo' | 'collapse' | 'dropdown' | 'dropdown_up' | 'search'
>;
