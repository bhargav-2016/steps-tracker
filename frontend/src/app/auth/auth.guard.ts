import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.getToken()) {
    return true;
  } else {
    // Fix: Instead of navigating as a side effect, return a UrlTree to redirect.
    // This is the idiomatic way to handle redirects in an Angular guard.
    return router.createUrlTree(['/login']);
  }
};
