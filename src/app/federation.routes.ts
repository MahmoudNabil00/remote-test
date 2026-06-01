import { Routes } from '@angular/router';

/**
 * Exposed to ProjectFlow shell via Module Federation (`exposedModule: './Routes'`).
 * Host mounts these under `/practice/*`.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'list',
  },
  {
    path: '',
    loadComponent: () =>
      import('./practice/practice-shell.component').then((m) => m.PracticeShellComponent),
    children: [
      {
        path: 'list',
        loadComponent: () =>
          import('./practice/practice-list.component').then((m) => m.PracticeListComponent),
        title: 'Practice · Sessions',
      },
      {
        path: 'schedule',
        loadComponent: () =>
          import('./practice/practice-schedule.component').then((m) => m.PracticeScheduleComponent),
        title: 'Practice · Schedule',
      },
      {
        path: 'insights',
        loadComponent: () =>
          import('./practice/practice-insights.component').then((m) => m.PracticeInsightsComponent),
        title: 'Practice · Insights',
      },
      {
        path: 'detail/:id',
        loadComponent: () =>
          import('./practice/practice-detail.component').then((m) => m.PracticeDetailComponent),
        title: 'Practice · Session',
      },
    ],
  },
];
