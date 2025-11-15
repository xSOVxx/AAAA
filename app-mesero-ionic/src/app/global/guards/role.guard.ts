import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStorageService } from '../services/auth-storage.service';
import { AuthService } from '../services/auth.service';
import { ROLES } from '../constans';

export const redirectByRoleGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const storageService = inject(AuthStorageService);

  const isAuth = await authService.isAuthenticated();
  if (!isAuth) {
    return router.parseUrl('/iniciar-sesion');
  }

  const rol = await storageService.getRol();

  switch (rol) {
    case ROLES.USUARIO_MOZO:
      return router.parseUrl('/pantalla-inicial');
    case ROLES.USUARIO_ADMIN:
      return router.parseUrl('/admin/listado-usuarios');
    case ROLES.USUARIO_COCINERO:
      return router.parseUrl('/admin/cocina');
    default:
      return router.parseUrl('/iniciar-sesion');
  }
};
