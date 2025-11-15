import { HTTP_RESPONSE } from '../constans';
import { IResponse } from '../interfaces/IResponse';
import { MainMapper } from './MainMapper';

/**
 * @summary Mapper encargado de transformar la respuesta del backend a la estructura `IResponse`.
 * @description Analiza la respuesta del backend para garantizar que cumpla con la estructura esperada,
 *              normalizando los mensajes y tipos de respuesta, y manejando casos especiales como errores
 *              de formato o respuestas incompletas.
 */
export class ResponseMapper extends MainMapper<any, IResponse> {
    /**
     * @summary Transforma la respuesta del backend en un objeto `IResponse` estandarizado.
     * @param responseBackend Respuesta recibida directamente del backend, de tipo genérico.
     * @returns {IResponse} Objeto con estructura uniforme que contiene tipo, mensajes y datos.
     */
    protected map(responseBackend: any): IResponse {
        let dataObj: IResponse = {
            tipo: HTTP_RESPONSE.MALFORMED_JSON,
            mensajes: ['JSON mal formado', responseBackend],
            data: null,
        };

        if (responseBackend !== null && typeof responseBackend === 'object') {
            if (
                responseBackend.data !== null &&
                typeof responseBackend.data === 'object'
            ) {
                dataObj = responseBackend;
            } else {
                /**
                 * Si la respuesta es pura sin tipo ni mensajes seteo data a la respuesta
                 */
                if (
                    responseBackend.data &&
                    responseBackend.tipo &&
                    responseBackend.mensajes
                ) {
                    dataObj = responseBackend;
                } else if (
                    !responseBackend.data &&
                    responseBackend.tipo &&
                    (responseBackend.mensajes || responseBackend.mensaje)
                ) {
                    dataObj = responseBackend;
                } else {
                    if (!responseBackend.tipo && !responseBackend.mensajes) {
                        dataObj = {
                            tipo: HTTP_RESPONSE.SUCCESS,
                            mensajes: [],
                            data: responseBackend,
                        };
                        if (
                            responseBackend.mensajes &&
                            Array.isArray(responseBackend.mensajes)
                        ) {
                            dataObj = {
                                tipo: HTTP_RESPONSE.SUCCESS,
                                mensajes: responseBackend.mensajes,
                                data: responseBackend,
                            };
                        }
                        if (
                            responseBackend.mensajes &&
                            !Array.isArray(responseBackend.mensajes)
                        ) {
                            dataObj = {
                                tipo: HTTP_RESPONSE.SUCCESS,
                                mensajes: [responseBackend.mensajes],
                                data: responseBackend,
                            };
                        }
                    } else {
                        if (
                            responseBackend.tipo ===
                            HTTP_RESPONSE.PERMISION_ERROR
                        ) {
                            dataObj = responseBackend;
                        }
                        if (responseBackend.tipo === HTTP_RESPONSE.SUCCESS) {
                            if (
                                responseBackend.mensajes &&
                                Array.isArray(responseBackend.mensajes)
                            ) {
                                dataObj = {
                                    tipo: responseBackend.tipo,
                                    mensajes: responseBackend.mensajes,
                                    data: responseBackend,
                                };
                            } else {
                                dataObj = {
                                    tipo: responseBackend.tipo,
                                    mensajes: [responseBackend.mensajes],
                                    data: responseBackend,
                                };
                            }
                        }
                        if (responseBackend.tipo === HTTP_RESPONSE.WARNING) {
                            if (
                                responseBackend.mensajes &&
                                Array.isArray(responseBackend.mensajes)
                            ) {
                                dataObj = {
                                    tipo: responseBackend.tipo,
                                    mensajes: responseBackend.mensajes,
                                    data: responseBackend,
                                };
                            } else {
                                dataObj = {
                                    tipo: responseBackend.tipo,
                                    mensajes: [responseBackend.mensajes],
                                    data: responseBackend,
                                };
                            }
                        }
                        if (responseBackend.tipo === HTTP_RESPONSE.INFO) {
                            if (
                                responseBackend.mensajes &&
                                Array.isArray(responseBackend.mensajes)
                            ) {
                                dataObj = {
                                    tipo: responseBackend.tipo,
                                    mensajes: responseBackend.mensajes,
                                    data: responseBackend,
                                };
                            } else {
                                dataObj = {
                                    tipo: responseBackend.tipo,
                                    mensajes: [responseBackend.mensajes],
                                    data: responseBackend,
                                };
                            }
                        }
                        if (responseBackend.tipo === HTTP_RESPONSE.ERROR) {
                            if (
                                responseBackend.mensajes &&
                                Array.isArray(responseBackend.mensajes)
                            ) {
                                /**
                                 * Si la respuesta tiene alguno de los siguientes problemas parseo
                                 * la respuesta indicando el origen del problema
                                 */
                                dataObj = {
                                    tipo: responseBackend.tipo,
                                    mensajes: [''],
                                    data: responseBackend,
                                };
                            } else {
                                dataObj = {
                                    tipo: responseBackend.tipo,
                                    mensajes: [responseBackend.mensajes],
                                    data: responseBackend,
                                };
                            }
                        }
                    }
                }
            }
        }
        return dataObj;
    }
}
