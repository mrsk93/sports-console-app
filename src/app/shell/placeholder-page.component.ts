import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-placeholder-page',
  template: `
    <main>
      <h1>{{ route.snapshot.data['title'] }}</h1>
      <p>{{ route.snapshot.data['description'] }}</p>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaceholderPageComponent {
  protected readonly route = inject(ActivatedRoute);
}
