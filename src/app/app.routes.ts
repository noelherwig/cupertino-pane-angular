import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'page1' },
  {
    path: 'page1',
    loadComponent: () => import('./routes/page1/page1.component').then(({ Page1Component }) => Page1Component),
  },
  {
    path: 'page2',
    loadComponent: () => import('./routes/page2/page2.component').then(({ Page2Component }) => Page2Component),
  },
  {
    path: 'page3',
    loadComponent: () => import('./routes/page3/page3.component').then(({ Page3Component }) => Page3Component),
  },
];
