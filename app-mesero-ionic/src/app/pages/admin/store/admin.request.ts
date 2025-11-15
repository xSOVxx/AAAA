import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';
import * as AdminInterface from './admin.interface';
import { ResponseMapper } from 'src/app/global/mappers/response.mapper';
import { IResponse } from 'src/app/global/interfaces/IResponse';

/**
 * @summary Servicio para realizar peticiones HTTP al backend relacionadas con funcionalidades core del sistema.
 * @description Proporciona métodos para login y logout mediante llamadas REST, y mapea las respuestas a una estructura estándar.
 */
@Injectable({
  providedIn: 'root',
})
export class AdminRequest {
  /** URL base para las peticiones, obtenida desde las variables de entorno */
  public urlBase = environment.URL_BASE;

  /** Instancia para transformar las respuestas recibidas */
  private responseMapper = new ResponseMapper();

  constructor(private http: HttpClient) {}

  /**
   * @summary Realiza la petición para obtener datos de cocina.
   * @param {AdminInterface.ICocina} params - Parámetros para login (store_id).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  cocinaRequest(params: AdminInterface.ICocina): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/tablee/getTableesCocina`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  }

  /**
   * @summary Realiza la petición para crear un nuevo salón.
   * @param {CoreInterface.ICreateSalon} params - Parámetros para crear un salón (store_id, lounge_name, cantidad_mesas).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public crearSalonRequest(
    params: AdminInterface.ICreateSalon
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/lounge/lounge`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para editar un salón existente.
   * @param {CoreInterface.ICreateSalon} params - Parámetros para editar un salón (lounge_id, lounge_name, cantidad_mesas).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * @description Se utiliza el mismo endpoint que para crear un salón, pero se envía el ID del salón a editar.
   * */
  public editarSalonRequest(
    params: AdminInterface.ICreateSalon
  ): Observable<IResponse> {
    return this.http
      .put(`${this.urlBase}/api/rest/lounge/lounge`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para actualizar mesa.
   * @param {AdminInterface.ICreateSalon} params - Parámetros para editar un salón (lounge_id, lounge_name, cantidad_mesas).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * @description Se utiliza el mismo endpoint que para crear un salón, pero se envía el ID del salón a editar.
   * */
  public editarMesaRequest(
    params: any
  ): Observable<IResponse> {
    return this.http
      .put(`${this.urlBase}/api/rest/tablee/tablee`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para crear una categoria
   * @param {AdminInterface.ICreateCategory} params - Parámetros para crear una categoría (category_id, category_name, category_categoryid, category_urlimage, category_state).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public crearCategoriaRequest(
    params: AdminInterface.ICreateCategory
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/category/category`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para editar una categoría.
   * @param {AdminInterface.ICreateCategory} params - Parámetros para editar una categoría (category_id, category_name, category_categoryid, category_urlimage, category_state).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public editarCategoriaRequest(
    params: AdminInterface.ICreateCategory
  ): Observable<IResponse> {
    return this.http
      .put(`${this.urlBase}/api/rest/category/category`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para obtener una lista de categorías.
   */
  public obtenerCategoriasRequest(params : any): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/category/getCategories`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary obtener una categoría por ID.
   * @param {number} category_id - ID de la categoría a obtener.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * @description Este método realiza una petición al backend para obtener los detalles de una categoría específica.
   */
  public obtenerCategoriaPorIdRequest(
    category_id: string
  ): Observable<IResponse> {
    return this.http
      .get(`${this.urlBase}/api/rest/category/category/${category_id}`)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };


  /**
   * @summary Realiza la petición para obtener una lista de productos.
   * @param {AdminInterface.IGetProducts} params - Parámetros para obtener productos (category_id, category_name, subcategory_id, subcategory_name).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * */
  public obtenerProductosRequest(
    params: any
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/product/getProducts`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para crear un producto.
   * @param {AdminInterface.ICreateProduct} params - Parámetros para crear un producto (product_id, product_name, product_price, product_categoryid, product_state).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public crearClienteRequest(
    params: AdminInterface.ICustomer
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/customer/customer`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para crear un producto.
   * @param {AdminInterface.ICreateProduct} params - Parámetros para crear un producto (product_id, product_name, product_price, product_categoryid, product_state).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public actualizarClienteRequest(
    params: AdminInterface.ICustomer
  ): Observable<IResponse> {
    return this.http
      .put(`${this.urlBase}/api/rest/customer/customer`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para crear un producto.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public obtenerClientesRequest(
    params: AdminInterface.ICustomer
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/customer/getCustomers`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

   /**
   * @summary Realiza la petición para crear un producto.
   * @param {AdminInterface.ICreateProduct} params - Parámetros para crear un producto (product_id, product_name, product_price, product_categoryid, product_state).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public crearProductoRequest(
    params: AdminInterface.IProduct
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/product/product`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para editar un producto.
   * @param {AdminInterface.ICreateProduct} params - Parámetros para editar un producto (product_id, product_name, product_price, product_categoryid, product_state).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public editarProductoRequest(
    params: AdminInterface.IProduct
  ): Observable<IResponse> {
    return this.http
      .put(`${this.urlBase}/api/rest/product/product`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para obtener listado de usuarios.
   * @param {any} params - Parámetros para obtener usuarios (store_id).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * */
  public obtenerUsuariosRequest(
    params: any 
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/user/listByFilters`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para crear un usuario.
   * @param {any} params - Parámetros para crear un usuario (store_id, user_name, user_email, user_password).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public crearUsuarioRequest(
    params: AdminInterface.IUser
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/user/user`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para editar un usuario.
   * @param {any} params - Parámetros para editar un usuario (user_id, user_name, user_email, user_password).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public editarUsuarioRequest(
    params: AdminInterface.IUser
  ): Observable<IResponse> {
    return this.http
      .put(`${this.urlBase}/api/rest/user/user`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para obtener un informe de ventas.
   * @param {any} params - Parámetros para obtener el informe (store_id, fecha_inicio, fecha_fin).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public obtenerInformeVentasRequest(
    params: any
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/sale/getSalesByInformes`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para agregar una venta.
   * @param {any} params - Parámetros para agregar una venta (sale_id, sale_date, sale_total, sale_storeid, sale_userid).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public agregarVentaRequest(
    params: any
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/sale/addSale`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };


  /**
   * @summary Realiza la petición despacharAgotarTodos de los pedidos de cocina.
   * @param {any} params - Parámetros para despachar o agotar todos los pedidos (store_id).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * */
  public despacharAgotarTodosRequest(
    params: any
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/orderr/orderr/cocina/despacharAgotarTodos`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };


  /**
   * @summary Realiza la petición para despacharAgotar pedidos de cocina.
   * @param {any} params - Parámetros para despachar o agotar un pedido (order_id, store_id).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * */
  public despacharAgotarPedidoRequest(
    params: any
  ): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/orderr/orderr/cocina/despacharAgotar`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };
};
