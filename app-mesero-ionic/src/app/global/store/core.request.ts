import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IResponse } from '../interfaces/IResponse';
import { ResponseMapper } from '../mappers/response.mapper';
import * as CoreInterface from './core.interface';

/**
 * @summary Servicio para realizar peticiones HTTP al backend relacionadas con funcionalidades core del sistema.
 * @description Proporciona métodos para login y logout mediante llamadas REST, y mapea las respuestas a una estructura estándar.
 */
@Injectable({
  providedIn: 'root',
})
export class CoreRequest {
  /** URL base para las peticiones, obtenida desde las variables de entorno */
  public urlBase = environment.URL_BASE;

  /** Instancia para transformar las respuestas recibidas */
  private responseMapper = new ResponseMapper();

  constructor(private http: HttpClient) {}

  /**
   * @summary Realiza la petición para iniciar sesión.
   * @param {CoreInterface.ICoreLogin} params - Parámetros para login (usuario, contraseña, etc.).
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  loginRequest(params: CoreInterface.ICoreLogin): Observable<IResponse> {
    return this.http
      .post(`${this.urlBase}/public/rest/common/login`, params)
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  }

  /**
   * @summary Realiza la petición para cerrar sesión eliminando el token de autenticación.
   * @param {CoreInterface.ICoreLogout} params - Parámetros para logout que contienen el token.
   * @returns {Observable<IResponse>} Observable con la respuesta transformada desde el backend.
   */
  logoutRequest(params: CoreInterface.ICoreLogout): Observable<IResponse> {
    return this.http
      .get(
        `${this.urlBase}/public/rest/common/deleteTokenByToken/${params.token}`
      )
      .pipe(
        map((data: any) => {
          const response = this.responseMapper.transform(data);
          return response;
        })
      );
  }
}
