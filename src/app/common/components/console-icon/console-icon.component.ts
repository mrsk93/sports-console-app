import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { NavigationIcon } from '../../navigation/navigation.config';

@Component({
  selector: 'app-console-icon',
  templateUrl: './console-icon.component.html',
  styleUrl: './console-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsoleIconComponent {
  readonly name = input.required<NavigationIcon>();
}
