import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ComponentStore } from '@ngrx/component-store';
import { catchError, forkJoin, of, switchMap, tap } from 'rxjs';
import {
  SesionError,
} from './pantalla-inicial.errors';
import { PantallaInicialRequest } from './pantalla-inicial.request';

import * as PantallaInterface from './pantalla-inicial.interface';
import { HTTP_RESPONSE, MESSAGE, ROLES } from 'src/app/global/constans';
import { ToastService } from 'src/app/global/services/toast.service';
import { UtilityService } from 'src/app/global/services/utility.service';
import { AuthStorageService } from 'src/app/global/services/auth-storage.service';
import { organizeCategories, organizeProducts } from 'src/app/global/utils';

interface State {
  salonList: any | null;
  salonListError: string | null;
  salonListLoading: boolean;

  mesaList: any | null;
  mesaListError: string | null;
  mesaListLoading: boolean;

  salonSelected: any;

  cateogiaList: any | null;
  cateogiaListError: string | null;
  cateogiaListLoading: boolean;

  // Estado para los productos 
  productoList: any | null;
  productoListError: string | null;
  productoListLoading: boolean;

  // Estado para la mesa en que se encuentra el usuario
  mesa : any | null;
  mesaError: string | null;
  mesaLoading: boolean;

  // Estado para la carta de productos
  carta: any | null;
  cartaError: string | null;
  cartaLoading: boolean;

  productosSimples: Array<any>;

  // Estado para pedidos que no están en la cocina
  pedidosPendienteList: any | null;
  // Estado para pedidos que están en la cocina
  pedidosList: any | null;
  pedidosListError: string | null;
  pedidosListLoading: boolean;

  // Estado para guardar los pedidos
  guardarPedidos: any | null;
  guardarPedidosError: string | null;
  guardarPedidosLoading: boolean;
};

const state: State = {
  salonList: null,
  salonListError: null,
  salonListLoading: false,

  mesaList: null,
  mesaListError: null,
  mesaListLoading: false,

  salonSelected: null,

  cateogiaList: null,
  cateogiaListError: null,
  cateogiaListLoading: false,

  // Estado para los productos
  productoList: null,
  productoListError: null,
  productoListLoading: false,

  // Estado para la mesa en que se encuentra el usuario
  mesa: null,
  mesaError: null,
  mesaLoading: false,

  // Estado para la carta de productos
  carta: null,
  cartaError: null,
  cartaLoading: false,

  productosSimples: [],

  // State para pedidos que no están en la cocina
  pedidosPendienteList: [],
  // State para pedidos que están en la cocina
  pedidosList: [],
  pedidosListError: null,
  pedidosListLoading: false,

  // Estado para guardar los pedidos
  guardarPedidos: null,
  guardarPedidosError: null,
  guardarPedidosLoading: false,

};

/**
 * @summary Store para manejar el estado de la plataforma.
 * @description Gestiona el estado reactivo con NgRx ComponentStore,
 *      interactuando con servicios de petición, almacenamiento y navegación.
 */
@Injectable({ providedIn: 'root' })
export class PantallaInicialComponentStore extends ComponentStore<State> {

  // Servicios inyectados
  router = inject(Router);
  pantallaInicialRequest = inject(PantallaInicialRequest);
  toastService = inject(ToastService);
  utilityService = inject(UtilityService);
  authStorageService = inject(AuthStorageService);

  // State de salones
  readonly salonList$ = this.select((state) => state.salonList);
  readonly salonListError$ = this.select((state) => state.salonListError);
  readonly salonListLoading$ = this.select((state) => state.salonListLoading);
  readonly salonSelected$ = this.select((state) => state.salonSelected);

  // State de mesas
  readonly mesaList$ = this.select((state) => state.mesaList);
  readonly mesaListError$ = this.select((state) => state.mesaListError);
  readonly mesaListLoading$ = this.select((state) => state.mesaListLoading);

  // State de categorias
  readonly cateogiaList$ = this.select((state) => state.cateogiaList);
  readonly cateogiaListError$ = this.select((state) => state.cateogiaListError);
  readonly cateogiaListLoading$ = this.select((state) => state.cateogiaListLoading);

  // State de productos
  readonly productoList$ = this.select((state) => state.productoList);
  readonly productoListError$ = this.select((state) => state.productoListError);
  readonly productoListLoading$ = this.select((state) => state.productoListLoading);

  // State de mesa
  readonly mesa$ = this.select((state) => state.mesa);
  readonly mesaError$ = this.select((state) => state.mesaError);
  readonly mesaLoading$ = this.select((state) => state.mesaLoading);

  // Estado para la carta de productos
  readonly carta$ = this.select((state) => state.carta);
  readonly cartaError$ = this.select((state) => state.cartaError);
  readonly cartaLoading$ = this.select((state) => state.cartaLoading);
  readonly productosSimples$ = this.select((state) => state.productosSimples);

  // State de pedidos pendientes
  readonly pedidosPendienteList$ = this.select((state) => state.pedidosPendienteList);
  // State de pedidos en la cocina
  readonly pedidosList$ = this.select((state) => state.pedidosList);
  readonly pedidosListError$ = this.select((state) => state.pedidosListError);
  readonly pedidosListLoading$ = this.select((state) => state.pedidosListLoading);
  // State para guardar pedidos
  readonly guardarPedidos$ = this.select((state) => state.guardarPedidos);
  readonly guardarPedidosError$ = this.select((state) => state.guardarPedidosError);
  readonly guardarPedidosLoading$ = this.select((state) => state.guardarPedidosLoading);
  
  constructor() {
    super(state);
  };

  /**
   * @summary Obtiene el estado de la cocina.
   * @returns {any | null} state de cocina o null.
   */
  public get salonList() {
    return this.get().salonList;
  };

  /**
   * @summary Obtene el salon seleccionado.
   * @returns {any | null} state de cocina o null.
   */
  public get salonSelected() {
    return this.get().salonSelected;
  };

  /**
   * @summary Obtiene el estado de la mesa.
   * @returns {any | null} state de mesa o null.
   */
  public get mesa() {
    return this.get().mesa;
  };

  /**
   * @summary Obtiene el estado de la carta de productos.
   * @returns {any | null} state de carta o null.
   */
  public get carta() {
    return this.get().carta;
  };

   /**
   * @summary Obtiene los pedidos pendientes.
   * @returns {any | null} Lista de pedidos pendientes o null.
   * @description Permite acceder a los pedidos que aún no han sido enviados a la cocina.
   */
  public get pedidosPendienteList() {
    return this.get().pedidosPendienteList;
  };

  /**
   * @summary Obtiene los pedidos que están en la cocina.
   * @returns {any | null} Lista de pedidos en la cocina o null.
   * @description Permite acceder a los pedidos que ya han sido enviados a la cocina.
   */
  public get pedidosList() {
    return this.get().pedidosList;
  };

  /**
   * @summary Efecto para obtener datos salones.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de Cocina, maneja estado de carga y errores.
   */
  readonly salonesEffect = this.effect<any>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          salonList: null,
          salonListError: null,
          salonListLoading: true,
        });
      }),
      switchMap((params) =>
        this.pantallaInicialRequest.obtenerLoungesRequest(params).pipe(
          tap((response) => {
            if (response.tipo === HTTP_RESPONSE.SUCCESS) {
              this.patchState({
                salonList: response.data,
                salonListError: null,
                salonListLoading: false,
              });

              // Si tenemos salones, seleccionamos el primero
              if (response.data.length > 0) {
                const salonSelected = response.data[0];
                this.patchState({
                  salonSelected: salonSelected,
                });
              };

            } else {
              this.patchState({
                salonList: null,
                salonListError: this.utilityService.getResponseMessage(
                  response.mensajes,
                  MESSAGE.ERROR
                ),
                salonListLoading: false,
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
            console.error('Error en salonListEffect', error.message);
            return of(
              this.patchState({
                salonList: null,
                salonListError: SesionError.General,
                salonListLoading: false,
              })
            );
          })
        )
      )
    )
  );

  /**
   * @summary Efecto para obtener datos de mesas.
   * @param criteria$ Observable con parámetros.
   * @description Ejecuta petición de Mesas, maneja estado de carga y errores.
   * 
   * @returns {Observable<any>} Observable con la respuesta de la petición.
   * @throws {Error} Si ocurre un error durante la petición.
   * @throws {Error} Si la respuesta no es válida.
   */
  readonly mesasEffect = this.effect<PantallaInterface.IMesaSalones>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          mesaList: null,
          mesaListError: null,
          mesaListLoading: true,
        });
      }),
      switchMap((params) =>
        this.pantallaInicialRequest.obtenerTablesByLoungeRequest(params.lounge_id, params.esGestion).pipe(
          tap((response) => {
            if (response.tipo === HTTP_RESPONSE.SUCCESS) {
              this.patchState({
                mesaList: response.data,
                mesaListError: null,
                mesaListLoading: false,
              });
            } else {
              this.patchState({
                mesaList: null,
                mesaListError: this.utilityService.getResponseMessage(
                  response.mensajes,
                  MESSAGE.ERROR
                ),
                mesaListLoading: false,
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
            console.error('Error en mesasEffect', error.message);
            return of(
              this.patchState({
                mesaList: null,
                mesaListError: SesionError.General,
                mesaListLoading: false,
              })
            );
          })
        )
      )
    )
  );

  /**
   * @summary Efecto para obtener datos de categorias.
   * @param criteria$ Observable con parámetros de obtener categorias.
   * @description Ejecuta petición de obtener categorias, maneja estado de carga y errores.
   */
  readonly categoriesEffect = this.effect<any>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          cateogiaList: null,
          cateogiaListLoading: true,
        });
      }),
      switchMap((params) =>
        this.pantallaInicialRequest.obtenerCategoriesRequest(params).pipe(
          tap((response) => {
            if (response.tipo === HTTP_RESPONSE.SUCCESS) {
              this.patchState({
                cateogiaList: response.data,
                cateogiaListLoading: false,
              });
            } else {
              this.patchState({
                cateogiaList: null,
                cateogiaListLoading: false,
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
            console.error('Error en categoriesEffect', error.message);
            return of(
              this.patchState({
                cateogiaList: null,
                cateogiaListLoading: false,
              })
            );
          })
        )
      )
    )
  );

  /**
   * @summary Efecto para obtener datos de la mesa.
   * @param criteria$ Observable con parámetros de obtener mesa.
   * @description Ejecuta petición de obtener mesa, maneja estado de carga y errores.
   */
  readonly mesaEffect = this.effect<{tablee_id : string}>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          mesa: null,
          mesaError: null,
          mesaLoading: true,
        });
      }),
      switchMap((params) =>
        this.pantallaInicialRequest.obtenerTableByIdRequest(params.tablee_id).pipe(
          tap((response) => {
            if (response.tipo === HTTP_RESPONSE.SUCCESS) {
              this.patchState({
                mesa: response.data,
                mesaError: null,
                mesaLoading: false,
              });
            } else {
              this.patchState({
                mesa: null,
                mesaError: this.utilityService.getResponseMessage(
                  response.mensajes,
                  MESSAGE.ERROR
                ),
                mesaLoading: false,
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
            console.error('Error en mesaEffect', error.message);
            return of(
              this.patchState({
                mesa: null,
                mesaError: SesionError.General,
                mesaLoading: false,
              })
            );
          })
        )
      )
    )
  );

  /**
   * @summary Efecto para obtener datos de productos.
   * @param criteria$ Observable con parámetros de obtener productos.
   * @description Ejecuta petición de obtener productos, maneja estado de carga y errores.
   */
  readonly productosEffect = this.effect<any>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          productoList: null,
          productoListError: null,
          productoListLoading: true,
        });
      }),
      switchMap((params) =>
        this.pantallaInicialRequest.obtenerProductsRequest({}).pipe(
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
            console.error('Error en productosEffect', error.message);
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
   * @summary Efecto para obtener la carta de productos.
   * @param criteria$ Observable con parámetros de obtener carta.
   * @description Ejecuta petición de obtener carta, maneja estado de carga y errores.
   */
 readonly cartaEffect = this.effect<any>((trigger$) =>
  trigger$.pipe(
    tap(() => {
      this.patchState({ 
        carta: null,
        cartaError: null,
        cartaLoading: true,
      });
    }),
    switchMap(() =>
      forkJoin({
        categorias: this.pantallaInicialRequest.obtenerCategoriesRequest({}),
        productos: this.pantallaInicialRequest.obtenerProductsRequest({}),
      }).pipe(
        tap(({ categorias, productos }) => {
          if (categorias.tipo === HTTP_RESPONSE.SUCCESS && productos.tipo === HTTP_RESPONSE.SUCCESS) {
            this.patchState({
              cateogiaList: [...categorias.data],
              productoList: [...productos.data],
              carta: organizeCategories([...categorias.data], [...productos.data]),
              productosSimples: organizeProducts([...productos.data], [...categorias.data]),
              cartaError: null,
              cartaLoading: false,
            });
          } else {
            this.patchState({ 
              cateogiaList: [], 
              productoList: [],
              cartaError: 'Error al obtener la carta, por favor intente nuevamente.',
              cartaLoading: false,
            });
            // this.toastService.showError('Error al cargar carta o productos');
          }
        }),
        catchError((error) => {
          console.error('Error en cartaYProductosEffect', error.message);
          // this.toastService.showError('Error inesperado al cargar datos');
          this.patchState({ 
            cateogiaList: [], 
            productoList: [],
            carta: null,
            cartaError: 'Error al obtener la carta, por favor intente nuevamente.',
            cartaLoading: false,
          });
          return of();
        })
      )
    )
  )
 );

  /**
   * @summary funcion para agregar un pedido a la lista de pedidos pendientes
   * @param {any} pedido - El pedido a agregar.
   * @description Agrega un pedido a la lista de pedidos pendientes.
   */
  readonly agregarPedidoPendiente = this.updater((state, pedido: any) => {
    const pedidosPendienteList = state.pedidosPendienteList || [];
    pedidosPendienteList.push(pedido);
    return {
      ...state,
      pedidosPendienteList: pedidosPendienteList,
    };
  });

  /**
   * @summary funcion para actualizar un pedido en la lista de pedidos pendientes
   * @param {any} index - El índice del pedido a actualizar.
   * @param {any} pedido - El pedido actualizado.
   * @description Actualiza un pedido en la lista de pedidos pendientes.
   */
  readonly actualizarPedidoPendiente = this.updater((state, { index, pedido }: { index: number, pedido: any }) => {
    const pedidosPendienteList = state.pedidosPendienteList || [];
    if (index >= 0 && index < pedidosPendienteList.length) {
      pedidosPendienteList[index] = pedido;
    };
    return {
      ...state,
      pedidosPendienteList: pedidosPendienteList,
    };
  });

  /**
   * @summary funcion para eliminar un pedido de la lista de pedidos pendientes
   * @param {any} index - El índice del pedido a eliminar.
   * @description Elimina un pedido de la lista de pedidos pendientes.
   */
  readonly eliminarPedidoPendiente = this.updater((state, index: number) => {
    const pedidosPendienteList = state.pedidosPendienteList || [];
    if (index >= 0 && index < pedidosPendienteList.length) {
      pedidosPendienteList.splice(index, 1);
    };
    return {
      ...state,
      pedidosPendienteList: pedidosPendienteList,
    };
  });

  /**
   * @summary Efecto para guardar pedidos.
   * @param criteria$ Observable con parámetros de guardar pedidos.
   * @description Ejecuta petición de guardar pedidos, maneja estado de carga y errores.
   */
  readonly guardarPedidosEffect = this.effect<any>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          guardarPedidos: null,
          guardarPedidosError: null,
          guardarPedidosLoading: true,
        });
      }),
      switchMap((params) =>
        this.pantallaInicialRequest.guardarOrdersRequest(params).pipe(
          tap((response) => {
            if (response.tipo === HTTP_RESPONSE.SUCCESS) {
              this.patchState({
                guardarPedidos: response.data,
                guardarPedidosError: null,
                guardarPedidosLoading: false,
              });
              // this.toastService.showSuccess('Pedidos guardados correctamente');
            } else {
              this.patchState({
                guardarPedidos: null,
                guardarPedidosError: this.utilityService.getResponseMessage(
                  response.mensajes,
                  MESSAGE.ERROR
                ),
                guardarPedidosLoading: false,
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
            console.error('Error en guardarPedidosEffect', error.message);
            return of(
              this.patchState({
                guardarPedidos: null,
                guardarPedidosError: SesionError.General,
                guardarPedidosLoading: false,
              })
            );
          })
        )
      )
    )
  );

  /**
   * @summary Efecto para obtener pedidos.
   * @param criteria$ Observable con parámetros de obtener pedidos.
   * @description Ejecuta petición de obtener pedidos, maneja estado de carga y errores.
   */
  readonly pedidosEffect = this.effect<any>((criteria$) =>
    criteria$.pipe(
      tap(() => {
        this.patchState({
          pedidosList: [],
          pedidosListError: null,
          pedidosListLoading: true,
        });
      }),
      switchMap((params) =>
        this.pantallaInicialRequest.obtenerOrdersRequest(params).pipe(
          tap((response) => {
            if (response.tipo === HTTP_RESPONSE.SUCCESS) {
              this.patchState({
                pedidosList: response.data,
                pedidosListError: null,
                pedidosListLoading: false,
              });
            } else {
              this.patchState({
                pedidosList: [],
                pedidosListError: this.utilityService.getResponseMessage(
                  response.mensajes,
                  MESSAGE.ERROR
                ),
                pedidosListLoading: false,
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
            console.error('Error en pedidosEffect', error.message);
            return of(
              this.patchState({
                pedidosList: [],
                pedidosListError: SesionError.General,
                pedidosListLoading: false,
              })
            );
          })
        )
      )
    )
  );

  /**
   * @summary obtener cuenta total de pedidos.
   * @param {any[]} pedidos - Lista de pedidos.
   * @returns {number} Total de la cuenta.
   * @description Calcula el total de la cuenta sumando los precios de los pedidos.
   * */
  public obtenerCuentaTotal(): number {
    const pedidos = [...this.get().pedidosList || []];
    const pedidosPendientes = this.get().pedidosPendienteList || [];
    const totalPendientes = pedidosPendientes.reduce((total : any, pedido : any) => {
      return total + (pedido.orderr_price * 1 * pedido.orderr_quantity * 1);
    } , 0);
    const totalCocina = pedidos.reduce((total, pedido) => {
      return total + (pedido.orderr_price * 1 * pedido.orderr_quantity * 1);
    }, 0);
    return totalPendientes + totalCocina;
  };

};
