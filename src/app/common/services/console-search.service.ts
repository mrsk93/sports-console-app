import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ConsoleSearchService {
  readonly query = signal('');
  readonly isActive = signal(false);

  activate(): void {
    this.isActive.set(true);
  }

  updateQuery(query: string): void {
    this.query.set(query);
    this.isActive.set(true);
  }

  reset(): void {
    this.query.set('');
    this.isActive.set(false);
  }
}
