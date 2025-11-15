/**
 * @summary Interfaz que representa la estructura general de una respuesta de API.
 * @description Contiene el tipo de respuesta, los datos devueltos y los mensajes asociados.
 */
export interface IResponse {
  /** Tipo o código que indica el estado o resultado de la respuesta (ej. éxito, error). */
  tipo: any;

  /** Datos devueltos por la API, puede ser cualquier estructura. */
  data: any;

  /** Mensajes relacionados con la respuesta, como errores, advertencias o información. */
  mensajes: any;
}
