import { Routes } from '@angular/router';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  {
    path: 'login',

    loadComponent: () =>
      import(
        './features/login/login.component'
      ).then(
        m => m.LoginComponent
      )
  },

  {
    path: 'dashboard',
    canActivate: [authGuard],

    loadComponent: () =>
      import(
        './features/instructor-dashboard/instructor-dashboard.component'
      ).then(
        m => m.InstructorDashboardComponent
      )
  },

  {
    path: 'enroll',
    canActivate: [authGuard],

    loadComponent: () =>
      import(
        './features/enrollment-form/enrollment-form'
      ).then(
        m => m.EnrollmentFormComponent
      )
  },

  {
    path: 'enrollments',
    canActivate: [authGuard],

    loadComponent: () =>
      import(
        './features/enrollment-list/enrollment-list.component'
      ).then(
        m => m.EnrollmentListComponent
      )
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];