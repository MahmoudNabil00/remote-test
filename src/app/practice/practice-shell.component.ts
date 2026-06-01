import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-practice-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="practice-app">
      <aside class="practice-sidebar">
        <div class="practice-brand">
          <span class="practice-brand__mark">P</span>
          <div>
            <strong>Practice</strong>
            <span>Remote MFE</span>
          </div>
        </div>
        <nav class="practice-nav">
          @for (item of navItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="is-active"
              class="practice-nav__link"
            >
              <span class="practice-nav__icon" aria-hidden="true">{{ item.icon }}</span>
              {{ item.label }}
            </a>
          }
        </nav>
      </aside>
      <main class="practice-main">
        <router-outlet />
      </main>
    </div>
  `,
  styleUrl: './practice-shell.component.scss',
})
export class PracticeShellComponent {
  readonly navItems = [
    { path: 'list', label: 'Sessions', icon: '◫' },
    { path: 'schedule', label: 'Schedule', icon: '◷' },
    { path: 'insights', label: 'Insights', icon: '◈' },
  ];
}
