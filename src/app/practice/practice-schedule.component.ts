import { Component } from '@angular/core';

interface ScheduleBlock {
  day: string;
  slots: { time: string; label: string; filled: boolean }[];
}

@Component({
  selector: 'app-practice-schedule',
  standalone: true,
  template: `
    <div class="practice-page schedule">
      <header class="practice-page__header">
        <div>
          <h1 class="practice-page__title">Schedule</h1>
          <p class="practice-page__subtitle">Week overview — dummy calendar blocks</p>
        </div>
        <span class="practice-pill">Jun 1 – Jun 7</span>
      </header>

      <div class="schedule-grid">
        @for (block of week; track block.day) {
          <div class="schedule-day">
            <h3>{{ block.day }}</h3>
            <ul>
              @for (slot of block.slots; track slot.time) {
                <li [class.is-filled]="slot.filled">
                  <span class="schedule-time">{{ slot.time }}</span>
                  <span class="schedule-label">{{ slot.label }}</span>
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './practice-schedule.component.scss',
})
export class PracticeScheduleComponent {
  readonly week: ScheduleBlock[] = [
    {
      day: 'Mon',
      slots: [
        { time: '9:00', label: 'Alex Morgan', filled: true },
        { time: '11:00', label: 'Open slot', filled: false },
        { time: '2:00', label: 'Sam Rivera', filled: true },
      ],
    },
    {
      day: 'Tue',
      slots: [
        { time: '10:00', label: 'Jordan Lee', filled: true },
        { time: '1:30', label: 'Open slot', filled: false },
      ],
    },
    {
      day: 'Wed',
      slots: [
        { time: '9:30', label: 'Casey Brooks', filled: true },
        { time: '3:00', label: 'Taylor Kim', filled: true },
      ],
    },
    {
      day: 'Thu',
      slots: [
        { time: '8:30', label: 'Open slot', filled: false },
        { time: '12:00', label: 'Team sync', filled: true },
      ],
    },
    {
      day: 'Fri',
      slots: [
        { time: '10:30', label: 'Riley Chen', filled: true },
        { time: '4:00', label: 'Open slot', filled: false },
      ],
    },
  ];
}
