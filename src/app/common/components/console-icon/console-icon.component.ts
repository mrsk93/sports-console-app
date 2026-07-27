import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { NavigationIcon } from '../../navigation/navigation.config';

@Component({
  selector: 'app-console-icon',
  template: `
    @switch (name()) {
      @case ('dashboard') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 15v2M12 11v6M16 8v9" />
        </svg>
      }
      @case ('sports') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path
            d="m12 3.5 2.6 4.1-1.1 3.5h-3l-1.1-3.5L12 3.5ZM4.2 10.5l4.9.6 2.9 3.2-1.5 4.5M19.8 10.5l-4.9.6-2.9 3.2 1.5 4.5"
          />
        </svg>
      }
      @case ('matches') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 6.5h14v11H5zM8 4v5M16 4v5M8 13h3M13 13h3M8 16h3" />
        </svg>
      }
      @case ('decisions') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m5 13 4 4L19 7" />
          <circle cx="12" cy="12" r="9" />
        </svg>
      }
      @case ('restricted') {
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10h12v9H6zM8 10V7a4 4 0 0 1 8 0v3M12 14v2" /></svg>
      }
      @case ('verification') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="m12 3 2.3 1.3 2.6.1 1.1 2.3 2 1.7-.6 2.6.6 2.6-2 1.7-1.1 2.3-2.6.1L12 21l-2.3-1.3-2.6-.1L6 17.3l-2-1.7.6-2.6L4 10.4l2-1.7 1.1-2.3 2.6-.1L12 3Z"
          />
          <path d="m8.5 12 2.2 2.2 4.8-4.8" />
        </svg>
      }
      @case ('video') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="5" width="16" height="14" rx="2" />
          <path d="m10 9 5 3-5 3V9Z" />
        </svg>
      }
      @case ('report') {
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16H6zM9 8h6M9 12h6M9 16h4" /></svg>
      }
      @case ('finance') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="6" width="17" height="12" rx="2" />
          <path d="M4 10h16M8 14h3" />
        </svg>
      }
      @case ('users') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 11a2.5 2.5 0 1 0 0-5M16 14.5a4 4 0 0 1 4.5 4.5" />
        </svg>
      }
      @case ('governing') {
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19h16M6 19V9l6-4 6 4v10M9 19v-5h6v5M4 10h16" /></svg>
      }
      @case ('organisation') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 20h16M6 20V7h7v13M13 20V4h5v16M8 10h2M8 13h2M15 7h2M15 10h2M15 13h2" />
        </svg>
      }
      @case ('settings') {
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="m9.5 4 .8-1h3.4l.8 1 1.3.6 1.2-.2 2.4 2.4-.2 1.2.6 1.3 1 .8v3.4l-1 .8-.6 1.3.2 1.2-2.4 2.4-1.2-.2-1.3.6-.8 1H10l-.8-1-1.3-.6-1.2.2-2.4-2.4.2-1.2-.6-1.3-1-.8v-3.4l1-.8.6-1.3-.2-1.2 2.4-2.4 1.2.2L9.5 4Z"
          />
          <circle cx="12" cy="12" r="3" />
        </svg>
      }
      @case ('menu') {
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14" /></svg>
      }
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      width: 24px;
      height: 24px;
      flex: 0 0 24px;
    }
    svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-width: 1.8;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsoleIconComponent {
  readonly name = input.required<NavigationIcon>();
}
