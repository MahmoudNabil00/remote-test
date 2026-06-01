import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

const PATIENTS: Record<string, { name: string; email: string; notes: string }> = {
  '1042': {
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    notes: 'Prefers morning slots. Last visit: follow-up on mobility exercises.',
  },
  '1043': {
    name: 'Jordan Lee',
    email: 'jordan.lee@example.com',
    notes: 'New patient — initial consult scheduled. Intake form pending.',
  },
  '1044': {
    name: 'Sam Rivera',
    email: 'sam.rivera@example.com',
    notes: 'Recurring therapy session. Progress stable.',
  },
  '1045': {
    name: 'Casey Brooks',
    email: 'casey.brooks@example.com',
    notes: 'Quarterly review completed. Next check-in in 3 months.',
  },
  '1046': {
    name: 'Taylor Kim',
    email: 'taylor.kim@example.com',
    notes: 'Check-in call. Awaiting confirmation.',
  },
  '1047': {
    name: 'Riley Chen',
    email: 'riley.chen@example.com',
    notes: 'Follow-up completed. No action items.',
  },
};

@Component({
  selector: 'app-practice-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="practice-page detail">
      <a class="practice-btn practice-btn--ghost detail-back" routerLink="../list">← Back to sessions</a>

      <header class="practice-page__header">
        <div>
          <h1 class="practice-page__title">{{ patient ? patient.name : 'Session' }}</h1>
          <p class="practice-page__subtitle">Session #{{ sessionId }}</p>
        </div>
        <span class="practice-pill">Detail view</span>
      </header>

      @if (patient) {
        <div class="detail-grid">
          <section class="detail-panel">
            <h2>Contact</h2>
            <dl>
              <dt>Email</dt>
              <dd>{{ patient.email }}</dd>
            </dl>
          </section>
          <section class="detail-panel detail-panel--wide">
            <h2>Notes</h2>
            <p>{{ patient.notes }}</p>
          </section>
          <section class="detail-panel">
            <h2>Actions</h2>
            <div class="detail-actions">
              <button type="button" class="practice-btn">Reschedule</button>
              <button type="button" class="practice-btn practice-btn--ghost">Send reminder</button>
            </div>
          </section>
        </div>
      } @else {
        <p class="detail-empty">No dummy data for session #{{ sessionId }}.</p>
      }
    </div>
  `,
  styleUrl: './practice-detail.component.scss',
})
export class PracticeDetailComponent {
  private readonly route = inject(ActivatedRoute);

  readonly sessionId = this.route.snapshot.paramMap.get('id') ?? '';
  readonly patient = PATIENTS[this.sessionId] ?? null;
}
