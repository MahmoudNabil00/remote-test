import { Component } from '@angular/core';

@Component({
  selector: 'app-practice-insights',
  standalone: true,
  template: `
    <div class="practice-page insights">
      <header class="practice-page__header">
        <div>
          <h1 class="practice-page__title">Insights</h1>
          <p class="practice-page__subtitle">Dummy metrics for the practice remote</p>
        </div>
      </header>

      <div class="insights-stats">
        @for (stat of stats; track stat.label) {
          <div class="insights-stat">
            <span class="insights-stat__value">{{ stat.value }}</span>
            <span class="insights-stat__label">{{ stat.label }}</span>
            <span class="insights-stat__delta" [class.positive]="stat.up" [class.negative]="!stat.up">
              {{ stat.up ? '↑' : '↓' }} {{ stat.change }}
            </span>
          </div>
        }
      </div>

      <section class="insights-chart">
        <h2>Weekly volume</h2>
        <div class="insights-bars" role="img" aria-label="Dummy bar chart">
          @for (bar of bars; track bar.day) {
            <div class="insights-bar">
              <div class="insights-bar__fill" [style.height.%]="bar.value"></div>
              <span>{{ bar.day }}</span>
            </div>
          }
        </div>
      </section>
    </div>
  `,
  styleUrl: './practice-insights.component.scss',
})
export class PracticeInsightsComponent {
  readonly stats = [
    { label: 'Sessions this week', value: '24', change: '12%', up: true },
    { label: 'No-shows', value: '2', change: '3%', up: false },
    { label: 'Avg. duration', value: '42m', change: '5%', up: true },
    { label: 'Satisfaction', value: '4.8', change: '0.2', up: true },
  ];

  readonly bars = [
    { day: 'M', value: 55 },
    { day: 'T', value: 72 },
    { day: 'W', value: 48 },
    { day: 'T', value: 80 },
    { day: 'F', value: 65 },
    { day: 'S', value: 30 },
    { day: 'S', value: 20 },
  ];
}
