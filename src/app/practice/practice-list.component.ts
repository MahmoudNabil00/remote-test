import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface PracticeSession {
  id: string;
  patient: string;
  type: string;
  time: string;
  status: 'confirmed' | 'pending' | 'completed';
}

@Component({
  selector: 'app-practice-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="practice-page">
      <header class="practice-page__header">
        <div>
          <h1 class="practice-page__title">Sessions</h1>
          <p class="practice-page__subtitle">Upcoming and recent practice appointments</p>
        </div>
        <span class="practice-pill">{{ sessions.length }} today</span>
      </header>

      <div class="practice-card-grid">
        @for (session of sessions; track session.id) {
          <article class="practice-card">
            <span [class]="statusClass(session.status)">{{ session.status }}</span>
            <h3>{{ session.patient }}</h3>
            <p>{{ session.type }} · {{ session.time }}</p>
            <div class="practice-card__meta">
              <span>#{{ session.id }}</span>
              <a class="practice-btn practice-btn--ghost" [routerLink]="['../detail', session.id]">
                View
              </a>
            </div>
          </article>
        }
      </div>
    </div>
  `,
  styleUrl: './practice-page.scss',
})
export class PracticeListComponent {
  readonly sessions: PracticeSession[] = [
    { id: '1042', patient: 'Alex Morgan', type: 'Follow-up', time: '9:00 AM', status: 'confirmed' },
    { id: '1043', patient: 'Jordan Lee', type: 'Initial consult', time: '10:30 AM', status: 'pending' },
    { id: '1044', patient: 'Sam Rivera', type: 'Therapy', time: '1:00 PM', status: 'confirmed' },
    { id: '1045', patient: 'Casey Brooks', type: 'Review', time: '3:15 PM', status: 'completed' },
    { id: '1046', patient: 'Taylor Kim', type: 'Check-in', time: '4:45 PM', status: 'pending' },
    { id: '1047', patient: 'Riley Chen', type: 'Follow-up', time: 'Yesterday', status: 'completed' },
  ];

  statusClass(status: PracticeSession['status']): string {
    const base = 'practice-pill ';
    if (status === 'completed') return base + 'practice-pill--muted';
    if (status === 'pending') return base + 'practice-pill--warn';
    return base + 'practice-pill--success';
  }
}
