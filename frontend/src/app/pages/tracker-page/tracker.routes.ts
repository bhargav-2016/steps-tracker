import { Routes } from '@angular/router';

export const TRACKER_ROUTES: Routes = [
    {
        path: 'steps',
        loadComponent: () => import('../../components/step-list/step-list.component').then(m => m.StepListComponent)
    },
    {
        path: 'add',
        loadComponent: () => import('../../components/step-form/step-form.component').then(m => m.StepFormComponent)
    },
    {
        path: 'edit/:id',
        loadComponent: () => import('../../components/step-form/step-form.component').then(m => m.StepFormComponent)
    },
    {
        path: 'settings',
        loadComponent: () => import('../settings-page/settings-page.component').then(m => m.SettingsPageComponent)
    },
    {
        path: '',
        redirectTo: 'steps',
        pathMatch: 'full'
    }
];