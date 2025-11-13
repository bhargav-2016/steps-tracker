import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { TrackerPageComponent } from './pages/tracker-page/tracker-page.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login-page/login-page.component').then(m => m.LoginPageComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/signup-page/signup-page.component').then(m => m.SignupPageComponent)
  },
  {
    path: 'tracker',
    component: TrackerPageComponent,
    canActivate: [authGuard],
    loadChildren: () => import('./pages/tracker-page/tracker.routes').then(m => m.TRACKER_ROUTES)
  },
  { path: '', redirectTo: '/tracker/steps', pathMatch: 'full' },
  { path: '**', redirectTo: '/tracker/steps' }
];
