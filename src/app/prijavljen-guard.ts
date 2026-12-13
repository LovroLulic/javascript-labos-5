import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServis } from './auth-servis';

export const prijavljenGuard: CanActivateFn = () => {
  const auth = inject(AuthServis);
  const router = inject(Router);
  return auth.prijavljen() ? true : router.parseUrl('/prijava');
};
