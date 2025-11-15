import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * @summary Guardia de rutas que protege el acceso a páginas para usuarios no autenticados.
 * @description Permite la navegación solo si el usuario NO está autenticado.
 *      Si el usuario ya está autenticado, redirige al dashboard.
 * @returns {Promise<boolean | import("@angular/router").UrlTree>}
 *      Devuelve `true` para permitir acceso, o un objeto UrlTree para redirigir al dashboard.
 */
export const authNotGuard: CanActivateFn = async () => {
    
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!(await authService.isAuthenticated())) {
        return true;
    }

    // Redirige al dashboard si el usuario ya está autenticado
    return router.parseUrl('/pantalla-inicial');
};
