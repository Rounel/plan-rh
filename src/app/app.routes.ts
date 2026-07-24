import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/home/home.page').then((component) => component.HomePage)
  },
  {
    path: 'modules/:moduleId/:pageId',
    loadComponent: () =>
      import('./features/module/module.page').then((component) => component.ModulePage)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
