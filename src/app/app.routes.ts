import { Routes } from '@angular/router';
import { modeGuard } from './core/services/mode.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/landing/landing.component').then(m => m.LandingComponent),
    canActivate: [modeGuard]
  },
  {
    path: 'sde',
    loadChildren: () => import('./features/sde/sde.routes').then(m => m.SDE_ROUTES)
  },
  {
    path: 'security',
    loadChildren: () => import('./features/security/security.routes').then(m => m.SECURITY_ROUTES)
  },
  {
    path: 'about',
    loadComponent: () => import('./components/about/about.component').then(m => m.AboutComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./components/contact/contact.component').then(m => m.ContactComponent)
  },
  {
    path: 'links',
    loadComponent: () => import('./components/linktree/linktree.component').then(m => m.LinktreeComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./components/services/services.component').then(m => m.ServicesComponent)
  },
  {
    path: 'landing',
    loadComponent: () => import('./features/landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'project/:id',
    loadComponent: () => import('./components/project-detail/project-detail.component').then(m => m.ProjectDetailComponent)
  },
  {
    path: 'security-policy',
    loadComponent: () => import('./components/responsible-disclosure/responsible-disclosure.component').then(m => m.ResponsibleDisclosureComponent)
  },
  {
    path: 'responsible-disclosure',
    redirectTo: 'security-policy',
    pathMatch: 'full'
  },
  { path: '**', redirectTo: '' }
];
