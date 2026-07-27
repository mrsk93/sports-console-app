export type ConsoleIconName =
  | 'arrow_left'
  | 'arrow_right'
  | 'buzzer_logo'
  | 'currency'
  | 'date'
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
  'arrow_left' | 'arrow_right' | 'buzzer_logo' | 'collapse' | 'dropdown' | 'dropdown_up' | 'search'
>;
