import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { ConsoleIconName } from '../../models/icon.model';

@Component({
  selector: 'app-console-icon',
  templateUrl: './console-icon.component.html',
  styleUrl: './console-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsoleIconComponent {
  readonly name = input.required<ConsoleIconName>();
}
