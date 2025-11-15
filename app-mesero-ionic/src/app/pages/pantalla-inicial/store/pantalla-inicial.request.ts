import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';
import * as CoreInterface from './pantalla-inicial.interface';
import { ResponseMapper } from 'src/app/global/mappers/response.mapper';
import { IResponse } from 'src/app/global/interfaces/IResponse';

/**
 * @summary Servicio para realizar peticiones HTTP al backend relacionadas con funcionalidades core del sistema.
 * @description Proporciona métodos para login y logout mediante llamadas REST, y mapea las respuestas a una estructura estándar.
 */
@Injectable({
  providedIn: 'root',
})
export class PantallaInicialRequest {
  /** URL base para las peticiones, obtenida desde las variables de entorno */
  public urlBase = environment.URL_BASE;

  /** Instancia para transformar las respuestas recibidas */
  private responseMapper = new ResponseMapper();

  constructor(private http: HttpClient) {}

  /**
   * @summary Realiza la petición para obtener datos de salones.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public obtenerLoungesRequest(params : any = null): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/lounge/getLounges`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  }

  /**
   * @summary Realiza la petición para obtener datos de mesas.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public obtenerTablesRequest(): Observable<IResponse> {
    return this.http
      .get(`${this.urlBase}/api/rest/tablee/getTables`)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  }

  /**
   * @summary Realiza la petición para obtener datos de mesas.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public obtenerTablesByLoungeRequest(lounge_id : any, esGestion : string): Observable<IResponse> {
    return this.http
      .get(`${this.urlBase}/api/rest/tablee/getTableeByLoungeId/${lounge_id}/${esGestion}`)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  }
  
   /**
     * @summary Realiza la petición para obtener datos de categorias
     * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
     */
    public obtenerCategoriesRequest(params: any): Observable<IResponse> {
      return this.http
        .post(`${this.urlBase}/api/rest/category/getCategories`, params)
        .pipe(
          map((data: any) => {
            const response = this.responseMapper.transform(data);
            return response;
          })
        );
    }
  
  /**
   * @summary Realiza la petición para obtener datos de una mesa específica.
   * @param {number} tableId - ID de la mesa a obtener.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * @throws {Error} Si ocurre un error durante la petición.
   *  */
  public obtenerTableByIdRequest(tableId: string): Observable<IResponse> {
    return this.http
      .get(`${this.urlBase}/api/rest/tablee/tablee/${tableId}`)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para obtener datos de productos.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  public obtenerProductsRequest(params: any): Observable<IResponse> {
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
   * @summary Realiza la petición para guardar lista de pedidos.
   * @param {CoreInterface.IOrder[]} orders - Lista de pedidos a guardar.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * @throws {Error} Si ocurre un error durante la petición.
   */
  public guardarOrdersRequest(order: any): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/orderr/addorOrder`, order)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para obtener pedidos
   * @param  {any} params - Parámetros de búsqueda para filtrar los pedidos.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * @throws {Error} Si ocurre un error durante la petición.
   */
  public obtenerOrdersRequest(params: any): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/api/rest/orderr/getOrders`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para editar un pedido.
   * @param {CoreInterface.IOrder} order - Pedido a editar.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * @throws {Error} Si ocurre un error durante la petición.
   *   
   */
  public editarOrderRequest(order: any): Observable<IResponse> {
    return this.http
      .put(`${this.urlBase}/api/rest/orderr/orderr`, order)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

  /**
   * @summary Realiza la petición para eliminar un pedido.
   * @param {number} orderId - ID del pedido a eliminar.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   * @throws {Error} Si ocurre un error durante la petición.
   */
  public eliminarOrderRequest(orderId: number): Observable<IResponse> {
    return this.http
      .delete(`${this.urlBase}/api/rest/orderr/orderr/${orderId}`)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  };

};
