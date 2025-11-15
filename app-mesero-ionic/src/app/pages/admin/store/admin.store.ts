import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ComponentStore } from '@ngrx/component-store';
import { catchError, of, switchMap, tap } from 'rxjs';
import {
  SesionError,
} from './admin.errors';
import { AdminRequest } from './admin.request';

import * as CoreInterface from './admin.interface';
import { HTTP_RESPONSE, MESSAGE, ROLES } from 'src/app/global/constans';
import { ToastService } from 'src/app/global/services/toast.service';
import { UtilityService } from 'src/app/global/services/utility.service';
import { AuthStorageService } from 'src/app/global/services/auth-storage.service';

interface State {

  cocina?: any;
  cocinaError?: any;
  cocinaLoading?: boolean;

  lounge?: any;
  loungeError?: any;
  loungeLoading?: boolean;

  mesaCreateOrEdit?: any;
  mesaCreateOrEditError?: any;
  mesaCreateOrEditLoading?: boolean;

  categoriaList?: any;
  categoriaListError?: any;
  categoriaListLoading?: boolean;

  categoriaCreateOrEdit?: any;
  categoriaCreateOrEditError?: any;
  categoriaCreateOrEditLoading?: boolean;

  customerCreateOrEdit?: any;
  customerCreateOrEditError?: any;
  customerCreateOrEditLoading?: any;
  customerList?: any;
  customerListLoading?: any;
  customerCreateOrEditSuccess: any;
  customerListError?: any;

  productoList?: any;
  productoListError?: any;
  productoListLoading?: boolean;

  userList?: any[];
  userListError?: any;
  userListLoading?: boolean;

  // Estado para almacenas el listado de ventas, en la vista de informe de ventas
  ventasList?: any[];
  ventasListError?: any;
  ventasListLoading?: boolean;

};

const state: State = {
  cocina: null,
  cocinaError: null,
  cocinaLoading: false,

  lounge: null,
  loungeError: null,
  loungeLoading: false,

  mesaCreateOrEdit: null,
  mesaCreateOrEditError: null,
  mesaCreateOrEditLoading: false,

  categoriaList: null,
  categoriaListError: null,
  categoriaListLoading: false,

  categoriaCreateOrEdit: null,
  categoriaCreateOrEditError: null,
  categoriaCreateOrEditLoading: false,

  customerCreateOrEdit: false,
  customerCreateOrEditError: null,
  customerCreateOrEditLoading: false,
  customerCreateOrEditSuccess: false,
  customerList: [],
  customerListLoading: false,
  customerListError: null,

  productoList: null,
  productoListError: null,
  productoListLoading: false,

  userList: [],
  userListError: null,
  userListLoading: false,

  // Estado para almacenas el listado de ventas, en la vista de informe de ventas
  ventasList: [],
  ventasListError: null,
  ventasListLoading: false,
};

/**
 * @summary Store para manejar el estado de sesión y logout en la aplicación.
 * @description Gestiona el estado reactivo de sesión y cierre de sesión utilizando NgRx ComponentStore,
 *      interactuando con servicios de petición, almacenamiento y navegación.
 */
@Injectable({ providedIn: 'root' })
export class AdminComponentStore extends ComponentStore<State> {

  router = inject(Router);
  adminRequest = inject(AdminRequest);
  toastService = inject(ToastService);
  utilityService = inject(UtilityService);
  authStorageService = inject(AuthStorageService);

  /** Observable del estado actual de la cocina */
  readonly cocina$ = this.select(({ cocina }) => cocina);
  readonly cocinaError$ = this.select(({ cocinaError }) => cocinaError);
  readonly cocinaLoading$ = this.select(({ cocinaLoading }) => cocinaLoading);

  /** Observable del estado actual del salón */
  readonly lounge$ = this.select(({ lounge }) => lounge);
  readonly loungeError$ = this.select(({ loungeError }) => loungeError);
  readonly loungeLoading$ = this.select(({ loungeLoading }) => loungeLoading);

  /** Observable del estado actual de la mesa */
  readonly mesaCreateOrEdit$ = this.select(({ mesaCreateOrEdit }) => mesaCreateOrEdit);
  readonly mesaCreateOrEditError$ = this.select(({ mesaCreateOrEditError }) => mesaCreateOrEditError);
  readonly mesaCreateOrEditLoading$ = this.select(({ mesaCreateOrEditLoading }) => mesaCreateOrEditLoading);

  /** Observable del estado actual de la categoría */
  readonly categoriaList$ = this.select(({ categoriaList }) => categoriaList);
  readonly categoriaListError$ = this.select(({ categoriaListError }) => categoriaListError);
  readonly categoriaListLoading$ = this.select(({ categoriaListLoading }) => categoriaListLoading);

  /** Observable del estado actual de la categoría */
  readonly customerCreateOrEdit$ = this.select(({ customerCreateOrEdit }) => customerCreateOrEdit);
  readonly customerCreateOrEditError$ = this.select(({ customerCreateOrEditError }) => customerCreateOrEditError);
  readonly customerCreateOrEditLoading$ = this.select(({ customerCreateOrEditLoading }) => customerCreateOrEditLoading);
  readonly customerListLoading$ = this.select(({ customerListLoading }) => customerListLoading);
  readonly customerListLoadingError$ = this.select(({ customerListError: customerListLoadingError }) => customerListLoadingError);
  readonly customerList$ = this.select(({ customerList }) => customerList);

  readonly categoriaCreateOrEdit$ = this.select(({ categoriaCreateOrEdit }) => categoriaCreateOrEdit);
  readonly categoriaCreateOrEditError$ = this.select(({ categoriaCreateOrEditError }) => categoriaCreateOrEditError);
  readonly categoriaCreateOrEditLoading$ = this.select(({ categoriaCreateOrEditLoading }) => categoriaCreateOrEditLoading);
  readonly customerCreateOrEditSuccess$ = this.select(({ customerCreateOrEditSuccess }) => customerCreateOrEditSuccess);

  /** Observable del estado actual del producto */
  readonly productoList$ = this.select(({ productoList }) => productoList);
  readonly productoListError$ = this.select(({ productoListError }) => productoListError);
  readonly productoListLoading$ = this.select(({ productoListLoading }) => productoListLoading);

  /** Observable del estado actual de los usuarios */
  readonly userList$ = this.select(({ userList }) => userList);
  readonly userListError$ = this.select(({ userListError }) => userListError);
  readonly userListLoading$ = this.select(({ userListLoading }) => userListLoading);

  /** Observable del estado actual de las ventas */
  readonly ventasList$ = this.select(({ ventasList }) => ventasList);
  readonly ventasListError$ = this.select(({ ventasListError }) => ventasListError);
  readonly ventasListLoading$ = this.select(({ ventasListLoading }) => ventasListLoading);
  

  constructor() {
    super(state);
  };

  /**
   * @summary Obtiene el estado de la cocina.
   * @returns {any | null} state de cocina o null.
   */
  public get cocina() {
    return this.get().cocina;
  };

  /**
   * @summary Efecto para obtener datos de coina.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de Cocina, maneja estado de carga y errores.
   */
  readonly cocinaEffect = this.effect<CoreInterface.ICocina>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          cocina: null,
          cocinaError: null,
          cocinaLoading: true,
        });
      }),
      switchMap((params) =>
        this.adminRequest.cocinaRequest(params).pipe(
          tap((response) => {
            if (response.tipo === HTTP_RESPONSE.SUCCESS) {
              this.patchState({
                cocina: response.data,
                cocinaError: null,
                cocinaLoading: false,
              });
            } else {
              this.patchState({
                cocina: null,
                cocinaError: this.utilityService.getResponseMessage(
                  response.mensajes,
                  MESSAGE.ERROR
                ),
                cocinaLoading: false,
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
            console.error('Error en cocinaEffect', error.message);
            return of(
              this.patchState({
                cocina: null,
                cocinaError: SesionError.General,
                cocinaLoading: false,
              })
            );
          })
        )
      )
    )
  );

  /**
   * @summary Efecto para crear un salón.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de creación de salón, maneja estado de carga y errores.
   * */
  readonly crearSalonEffect = this.effect<CoreInterface.ICreateSalon>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            lounge: null,
            loungeError: null,
            loungeLoading: true,
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.crearSalonRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  lounge: response.data,
                  loungeError: null,
                  loungeLoading: false,
                });
                this.toastService.showSuccess(
                  this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.SUCCESS
                  )
                );
              } else {
                this.patchState({
                  lounge: null,
                  loungeError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.ERROR
                  ),
                  loungeLoading: false,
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
              console.error('Error en crearSalonEffect', error.message);
              return of(
                this.patchState({
                  lounge: null,
                  loungeError: SesionError.General,
                  loungeLoading: false,
                })
              );
            })
          )
        )
      )
  );
  /**
   * @summary Efecto para editar un salón.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de edición de salón, maneja estado de carga y errores.
   * */
  readonly editarSalonEffect = this.effect<CoreInterface.ICreateSalon>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            lounge: null,
            loungeError: null,
            loungeLoading: true,
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.editarSalonRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  lounge: response.data,
                  loungeError: null,
                  loungeLoading: false,
                });
                this.toastService.showSuccess(
                  this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.SUCCESS
                  )
                );
              } else {
                this.patchState({
                  lounge: null,
                  loungeError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.ERROR
                  ),
                  loungeLoading: false,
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
              console.error('Error en editarSalonEffect', error.message);
              return of(
                this.patchState({
                  lounge: null,
                  loungeError: SesionError.General,
                  loungeLoading: false,
                })
              );
            })
          )
        )
      )
  );
  /**
   * @summary Efecto para actualizar una mesa.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de actualización de mesa, maneja estado de carga y errores.
   * */
  readonly actualizarMesaEffect = this.effect<CoreInterface.ICreateSalon>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            mesaCreateOrEdit: null,
            mesaCreateOrEditError: null,
            mesaCreateOrEditLoading: true,
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.editarMesaRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  mesaCreateOrEdit: response.data,
                  mesaCreateOrEditError: null,
                  mesaCreateOrEditLoading: false,
                }); 
                this.toastService.showSuccess(
                  this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.SUCCESS
                  )
                );
              }
              else {
                this.patchState({
                  mesaCreateOrEdit: null,
                  mesaCreateOrEditError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.ERROR
                  ),
                  mesaCreateOrEditLoading: false,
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
              console.error('Error en actualizarMesaEffect', error.message);
              return of(
                this.patchState({
                  mesaCreateOrEdit: null,
                  mesaCreateOrEditError: SesionError.General,
                  mesaCreateOrEditLoading: false,
                })
              );
            })
          )
        )
      )
  );

  /**
   * @summary Efecto para obtener la lista de categorías.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de obtención de categorías, maneja estado de carga y errores.
   * */
  readonly obtenerCategoriasEffect = this.effect<any>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            categoriaList: null,
            categoriaListError: null,
            categoriaListLoading: true,
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.obtenerCategoriasRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  categoriaList: response.data,
                  categoriaListError: null,
                  categoriaListLoading: false,
                });
              } else {
                this.patchState({
                  categoriaList: null,
                  categoriaListError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.ERROR
                  ),
                  categoriaListLoading: false,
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
              console.error('Error en obtenerCategoriasEffect', error.message);
              return of(
                this.patchState({
                  categoriaList: null,
                  categoriaListError: SesionError.General,
                  categoriaListLoading: false,
                })
              );
            })
          )
        )
      )
  );
  /**
   * @summary Efecto para crear una categoría.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de creación de categoría, maneja estado de carga y errores.
   * */
  readonly crearCategoriaEffect = this.effect<CoreInterface.ICreateCategory>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            categoriaList: null,
            categoriaListError: null,
            categoriaListLoading: true,
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.crearCategoriaRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  categoriaList: response.data,
                  categoriaListError: null,
                  categoriaListLoading: false,
                });
                this.toastService.showSuccess(
                  this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.SUCCESS
                  )
                );
              } else {
                this.patchState({
                  categoriaList: null,
                  categoriaListError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.ERROR
                  ),
                  categoriaListLoading: false,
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
              console.error('Error en crearCategoriaEffect', error.message);
              return of(
                this.patchState({
                  categoriaList: null,
                  categoriaListError: SesionError.General,
                  categoriaListLoading: false,
                })
              );
            })
          )
        )
      )
  );

  /**
   * @summary Efecto para obtener la lista de productos.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de obtención de productos, maneja estado de carga y errores.
   * */
  readonly obtenerProductosEffect = this.effect<any>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            productoList: null,
            productoListError: null,
            productoListLoading: true,
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.obtenerProductosRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  productoList: response.data,
                  productoListError: null,
                  productoListLoading: false,
                });
              } else {
                this.patchState({
                  productoList: null,
                  productoListError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.ERROR
                  ),
                  productoListLoading: false,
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
              console.error('Error en obtenerProductosEffect', error.message);
              return of(
                this.patchState({
                  productoList: null,
                  productoListError: SesionError.General,
                  productoListLoading: false,
                })
              );
            })
          )
        )
      )
  );

  /**
   * @summary Efecto para obtener la lista de clientes.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de obtención de clientes, maneja estado de carga y errores.
   * */
  readonly obtenerClientesEffect = this.effect<any>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            customerList: null,
            customerListLoading: true,
            customerListError: null,
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.obtenerClientesRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  customerList: response.data,
                  customerListError: null,
                  customerListLoading: false,
                });
              } else {
                this.patchState({
                  categoriaList: null,
                  categoriaListError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.ERROR
                  ),
                  categoriaListLoading: false,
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
              console.error('Error en obtenerClientesEffect', error.message);
              return of(
                this.patchState({
                  customerList: null,
                  customerListError: SesionError.General,
                  customerListLoading: false,
                })
              );
            })
          )
        )
      )
  );
  readonly crearClienteEffect = this.effect<any>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            // customerList: null,
            customerCreateOrEditLoading: true,
            customerCreateOrEditError: null,
            customerCreateOrEditSuccess: false,
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.crearClienteRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  customerCreateOrEditError: null,
                  customerCreateOrEditLoading: false,
                  customerCreateOrEditSuccess: true,
                });

                this.toastService.showSuccess(
                  this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.SUCCESS
                  )
                );

              } else {
                this.patchState({
                  customerCreateOrEditError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.ERROR
                  ),
                  customerCreateOrEditLoading: false,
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
              console.error('Error en obtenerClientesEffect', error.message);
              return of(
                this.patchState({
                  customerCreateOrEditError: SesionError.General,
                  customerCreateOrEditLoading: false,
                })
              );
            })
          )
        )
      )
  );
  readonly actualizarClienteEffect = this.effect<any>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            // customerList: null,
            customerCreateOrEditLoading: true,
            customerCreateOrEditError: null,
            customerCreateOrEditSuccess: false
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.actualizarClienteRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  customerCreateOrEditError: null,
                  customerCreateOrEditLoading: false,
                  customerCreateOrEditSuccess: true,
                });

                this.toastService.showSuccess(
                  this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.SUCCESS
                  )
                );

              } else {
                this.patchState({
                  customerCreateOrEditError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.SUCCESS
                  ),
                  customerCreateOrEditLoading: false,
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
              console.error('Error en obtenerClientesEffect', error.message);
              return of(
                this.patchState({
                  customerCreateOrEditError: SesionError.General,
                  customerCreateOrEditLoading: false,
                })
              );
            })
          )
        )
      )
  );

  /**
   * Actualiza el estado de customerCreateOrEditSuccess
   */
  public setCustomerCreateOrEditSuccess(value: boolean) {
    this.patchState({
      customerCreateOrEditSuccess: value,
    });
  };

  /**
   * @summary Efecto para obtener la lista de usuarios.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de obtención de usuarios, maneja estado de carga y errores.
   * */
  readonly obtenerUsuariosEffect = this.effect<any>(
    (criteria$) =>
      criteria$.pipe(
        tap(() => {
          this.patchState({
            userList: [],
            userListError: null,
            userListLoading: true,
          });
        }
        ),
        switchMap((params) =>
          this.adminRequest.obtenerUsuariosRequest(params).pipe(
            tap((response) => {
              if (response.tipo === HTTP_RESPONSE.SUCCESS) {
                this.patchState({
                  userList: response.data,
                  userListError: null,
                  userListLoading: false,
                });
              } else {
                this.patchState({
                  userList: [],
                  userListError: this.utilityService.getResponseMessage(
                    response.mensajes,
                    MESSAGE.ERROR
                  ),
                  userListLoading: false,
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
              console.error('Error en obtenerUsuariosEffect', error.message);
              return of(
                this.patchState({
                  userList: [],
                  userListError: SesionError.General,
                  userListLoading: false,
                })
              );
            })
          )
        )
      )
  );

  /**
   * @summary Efecto para obtener la lista de ventas.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de obtención de ventas, maneja estado de carga y errores.
   * */
  readonly obtenerVentasEffect = this.effect<any>((criteria$) =>
  criteria$.pipe(
    tap(() =>
      this.patchState({
        ventasList: [],
        ventasListError: null,
        ventasListLoading: true,
      })
    ),
    switchMap((params) =>
      this.adminRequest.obtenerInformeVentasRequest(params).pipe(
        tap((response) => {
          const esExito = response.tipo === HTTP_RESPONSE.SUCCESS;

          this.patchState({
            ventasList: esExito ? response.data : [],
            ventasListError: esExito
              ? null
              : this.utilityService.getResponseMessage(response.mensajes, MESSAGE.ERROR),
            ventasListLoading: false,
          });

          if (!esExito) {
            this.patchState({
              ventasList: [],
              ventasListLoading: false,
              ventasListError: this.utilityService.getResponseMessage(response.mensajes, MESSAGE.ERROR),
            });
          }
        }),
        catchError((error) => {
          console.error('Error en obtenerVentasEffect', error.message);
          this.patchState({
            ventasList: [],
            ventasListError: SesionError.General,
            ventasListLoading: false,
          });
          return of();
        })
      )
    )
  )
);


};
