export type ConsoleIconName =
  | 'apple'
  | 'arrow_left'
  | 'buzzer_logo'
  | 'currency'
  | 'dropdown'
  | 'dropdown_up'
  | 'featured'
  | 'google'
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
  'apple' | 'arrow_left' | 'buzzer_logo' | 'collapse' | 'dropdown' | 'dropdown_up' | 'google' | 'search'
>;
