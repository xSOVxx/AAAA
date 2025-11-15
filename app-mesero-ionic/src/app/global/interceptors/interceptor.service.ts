import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, take, tap, timeout } from 'rxjs/operators';
import { ActivationEnd, Router } from '@angular/router';
import { CancelRequestService } from './cancel.request.service';
import { HTTP_RESPONSE } from '../constans';
import { CoreComponentStore } from '../store/core.store';

@Injectable()
export class HttpTokenInterceptor implements HttpInterceptor {
  /**
   * Contiene la ruta de conexión a backend publico
   */
  constructor(
    private router: Router,
    private httpCancelService: CancelRequestService,
    private _appCoreComponentStore: CoreComponentStore
  ) {
    router.events.subscribe((event) => {
      // An event triggered at the end of the activation part of the Resolve phase of routing.
      if (event instanceof ActivationEnd) {
        // Cancel pending calls
        this.httpCancelService.cancelPendingRequests();
      }
    });
  }

  /**
   * Interceptor soporta captura de token para peticiones que apunten a api y
   * detecta la navegacion entre router para cancelar la peticion
   */

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const headersConfig = {
      Authorization: '',
    };

    const authToken = this.getCurrentAuthToken;
    // console.log('token interceptor',authToken);

    if (authToken) {
      if (
        req.url.toString() &&
        (req.url.toString().indexOf('api/rest') >= 0 ||
          req.url.toString().indexOf('readonly/rest') >= 0 ||
          req.url.toString().indexOf('server/') >= 0 ||
          req.url.toString().indexOf('logistica/rest') >= 0)
      ) {
        headersConfig.Authorization = 'Token token="' + authToken + '"';
      }
    }

    const request = req.clone({ setHeaders: headersConfig });
    return next.handle(request).pipe(
      tap((event: HttpEvent<any>) => {
        if (event instanceof HttpResponse) {
          event = event.clone({
            body: this.redireccionarSegunRespuesta(event.body),
          });
        }
        return event;
        // Cancela la peticion al navegar entre routers
      })
      //Cancelo la peticion si pasa los 30 seg
      //timeout(60000)
    );
  }

  private async redireccionarSegunRespuesta(body: any) {
    if (Number(body.tipo) === Number(HTTP_RESPONSE.PERMISION_ERROR)) {
      this._appCoreComponentStore.deleteSession();
    }
  }

  private get getCurrentAuthToken() {
    let authToken = null;
    const currentProviderSub = this._appCoreComponentStore.session$
      .pipe(
        take(1),
        filter((session) => session && session.token && session.token != ''),
        tap((sessionStore) => {
          authToken = sessionStore.token;
        })
      )
      .subscribe();
    currentProviderSub.unsubscribe();
    return authToken;
  }
}
