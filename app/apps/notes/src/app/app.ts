import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { HealthApiService } from './core/api/health-api.service';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  template: `
    <main>
      <h1>Nurse Notes</h1>

      @if (health$ | async; as health) {
        <p>API status: {{ health.status }}</p>
        <p>Service: {{ health.service }}</p>
      } @else {
        <p>Checking API connection...</p>
      }
    </main>
  `,
})
export class App {
  private readonly healthApi = inject(HealthApiService);

  protected readonly health$ = this.healthApi.getHealth();
}
