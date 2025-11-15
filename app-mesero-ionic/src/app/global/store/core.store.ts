import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ComponentStore } from '@ngrx/component-store';
import { catchError, of, switchMap, tap } from 'rxjs';
import {
  SesionError,
} from './core.errors';
import { CoreRequest } from './core.request';
import { AuthStorageService } from '../services/auth-storage.service';
import { HTTP_RESPONSE, MESSAGE, ROLES } from '../constans';

import * as CoreInterface from './core.interface';
import { ToastService } from '../services/toast.service';
import { UtilityService } from '../services/utility.service';

interface State {
  session: any;
  sessionError: SesionError | string | null;
  sessionLoading: boolean;

  logout: any;
  logoutError: SesionError | string | null;
  logoutLoading: boolean;

  // Para el evento generico de varios componentes
  event: any;
}

const state: State = {
  session: null,
  sessionError: null,
  sessionLoading: false,

  logout: null,
  logoutError: null,
  logoutLoading: false,

  event: null,
};

/**
 * @summary Store para manejar el estado de sesión y logout en la aplicación.
 * @description Gestiona el estado reactivo de sesión y cierre de sesión utilizando NgRx ComponentStore,
 *      interactuando con servicios de petición, almacenamiento y navegación.
 */
@Injectable({ providedIn: 'root' })
export class CoreComponentStore extends ComponentStore<State> {
  router = inject(Router);
  coreRequest = inject(CoreRequest);
  toastService = inject(ToastService);
  utilityService = inject(UtilityService);
  authStorageService = inject(AuthStorageService);

  /** Observable del estado actual de la sesión */
  readonly session$ = this.select(({ session }) => session);

  /** Observable del error de sesión si existe */
  readonly sessionError$ = this.select(({ sessionError }) => sessionError);

  /** Observable que indica si la sesión está cargando */
  readonly sessionLoading$ = this.select(
    ({ sessionLoading }) => sessionLoading
  );

  /** Observable del estado actual del logout */
  readonly logout$ = this.select(({ logout }) => logout);

  /** Observable del error de logout si existe */
  readonly logoutError$ = this.select(({ logoutError }) => logoutError);

  /** Observable que indica si el logout está en proceso */
  readonly logoutLoading$ = this.select(({ logoutLoading }) => logoutLoading);

  /** Observable del evento genérico para varios componentes */
  readonly event$ = this.select(({ event }) => event);

  constructor() {
    super(state);
  }

  /**
   * @summary Obtiene el token de autenticación actual.
   * @returns {string | undefined} Token de sesión si existe.
   */
  public get token() {
    return this.get().session?.token?.token_value;
  }

  /**
   * @summary Obtiene la sesión actual.
   * @returns Estado de sesión actual.
   */
  public get sesion() {
    return this.get().session;
  }

  /**
   * @summary Obtiene la información del usuario desde la sesión.
   * @returns Objeto con los datos del usuario o undefined si no hay sesión.
   */
  public get usuario() {
    const session = this.get().session;

    if (session) {
      return {
        usuario_nick: session.usuario_nick,
        usuario_clave: session.usuario_clave,
        usuario_nombres: session.usuario_nombres,
        usuario_apellidos: session.usuario_apellidos,
        usuario_dni: session.usuario_dni,
        usuario_cargo: session.usuario_cargo,
        usuario_direccion: session.usuario_direccion,
        usuario_correo: session.usuario_correo,
        usuario_telefono: session.usuario_telefono,
        usuario_estado: session.usuario_estado,
      };
    }

    return undefined;
  }

  public get userAuthenticated() {
    const session = this.get().session;

    if (session) {
      return session;
    }

    return undefined;
  }

  /**
   * @summary Actualiza el estado de sesión con un nuevo valor.
   * @param value Nuevo objeto de sesión.
   */
  readonly setSession = this.updater((state, value: any) => {
    return {
      ...state,
      session: { ...value },
    };
  });

   /**
   * @summary Actualiza el evento para varios componentes.
   * @param value Nuevo evento.
   * @description Permite que varios componentes escuchen y reaccionen a un evento común.
   */
  readonly setEvent = this.updater((state, value: any) => {
    return {
      ...state,
      event: value,
    };
  });

  /**
   * @summary Elimina la sesión actual y redirige al login.
   */
  readonly deleteSession = this.updater((state) => {
    this.authStorageService.deleteDataSession();
    this.router.navigate(['/iniciar-sesion']);
    return {
      ...state,
      session: null,
    };
  });

  /**
   * @summary Efecto para realizar login.
   * @param criteria$ Observable con parámetros de login.
   * @description Ejecuta petición de login, maneja estado de carga y errores, guarda sesión en almacenamiento local y navega a dashboard.
   */
  readonly loginEffect = this.effect<CoreInterface.ICoreLogin>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          session: null,
          sessionError: null,
          sessionLoading: true,
        });
      }),
      switchMap((params) =>
        this.coreRequest.loginRequest(params).pipe(
          tap((response) => {
            if (response.tipo === HTTP_RESPONSE.SUCCESS) {

              this.authStorageService.saveDataSession(response.data);
              this.patchState({
                session: response.data,
                sessionError: null,
                sessionLoading: false,
              });
              // this.router.navigate(['/pantalla-inicial']);

              // Validamos por el tipo de rol lo redirigimos a la pantalla correspondiente
              if (response.data.user_rol === ROLES.USUARIO_COCINERO) {
                this.router.navigate(['/admin/cocina']);
              } else if (response.data.user_rol === ROLES.USUARIO_MOZO) {
                this.router.navigate(['/pantalla-inicial']);
              } else if (response.data.user_rol === ROLES.USUARIO_ADMIN) {
                this.router.navigate(['/admin/informe-ventas']);
              } else {
                this.router.navigate(['/pantalla-inicial']);
              }


            } else {
              this.patchState({
                session: null,
                sessionError: this.utilityService.getResponseMessage(
                  response.mensajes,
                  MESSAGE.ERROR
                ),
                sessionLoading: false,
              });
              this.toastService.showError(
                this.utilityService.getResponseMessage(
                  response.mensajes,
                  MESSAGE.ERROR
                )
              );
            }
          }),
          catchError((error) => {
            // Manejo de errores
            this.toastService.showError(
              this.utilityService.getResponseMessage(
                error.mensajes,
                MESSAGE.ERROR
              )
            );
            console.error('Error en loginEffect', error.message);
            return of(
              this.patchState({
                session: null,
                sessionError: SesionError.General,
                sessionLoading: false,
              })
            );
          })
        )
      )
    )
  );

  /**
   * @summary Efecto para realizar logout.
   * @param criteria$ Observable con parámetros de logout.
   * @description Ejecuta petición de logout, maneja estado de carga y errores, elimina sesión y redirige al login.
   */
  readonly logoutEffect = this.effect<CoreInterface.ICoreLogout>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          logout: null,
          logoutLoading: true,
        });
      }),
      switchMap((params) =>
        this.coreRequest.logoutRequest(params).pipe(
          tap((response) => {
            if (response.tipo === HTTP_RESPONSE.SUCCESS) {
              this.patchState({
                logout: response.data,
                logoutLoading: false,
              });
              this.authStorageService.deleteDataSession();
              this.router.navigate(['/iniciar-sesion']);
            } else {
              this.patchState({
                logout: null,
                logoutLoading: false,
              });
              this.toastService.showError(
                this.utilityService.getResponseMessage(
                  response.mensajes,
                  MESSAGE.ERROR
                )
              );
            }
          }),
          catchError((error) => {
            console.error('Error en logoutEffect', error.message);
            return of(
              this.patchState({
                logout: null,
                logoutLoading: false,
              })
            );
          })
        )
      )
    )
  );
}
