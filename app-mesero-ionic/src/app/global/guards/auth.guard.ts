import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { AuthStorageService } from '../services/auth-storage.service';
import { ROLES } from '../constans';

/**
 * @summary Guardia de rutas que protege el acceso a rutas restringidas.
 * @description Verifica si el usuario está autenticado antes de permitir la navegación.
 *      Si no está autenticado, redirige a la página de inicio de sesión.
 * @returns {Promise<boolean | import("@angular/router").UrlTree>}
 *      Devuelve `true` si el usuario está autenticado, o un objeto UrlTree para redirigir al login.
 */
export const authGuard: CanActivateFn = async () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (await authService.isAuthenticated()) {
        return true;
    };

    // Redirige a la página de inicio de sesión si no está autenticado
    return router.parseUrl('/iniciar-sesion');
};

// role-redirect.guard.ts
export const roleRedirectGuard: CanActivateFn = async () => {
  const storageService = inject(AuthStorageService);
  const router = inject(Router);
  const currentUrl = router.url;

  const rol = await storageService.getRol();

  const roleRedirectMap: Record<string, string> = {
    [ROLES.USUARIO_MOZO]: '/pantalla-inicial',
    [ROLES.USUARIO_ADMIN]: '/admin',
    [ROLES.USUARIO_COCINERO]: '/cocina'
  };

  const expectedRoute = roleRedirectMap[rol];

  // Si ya está en la ruta correcta, dejarlo pasar
  if (currentUrl.startsWith(expectedRoute)) {
    return true;
  }

  // Si no, redirigirlo a la ruta que le corresponde
  return router.parseUrl(expectedRoute);
};

