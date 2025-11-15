/**
 * @summary Interfaz genérica para mapeadores de datos.
 * @description Define métodos para transformar entidades o arreglos de un tipo fuente `S`
 *              a un tipo destino `T`.
 * 
 * @template S Tipo de la entidad fuente.
 * @template T Tipo de la entidad destino.
 */
export interface IMapper<S, T> {
  /**
   * @summary Transforma una entidad del tipo `S` a una del tipo `T`.
   * @param entity Entidad fuente a transformar.
   * @returns Entidad transformada al tipo destino `T`.
   */
  transform(entity: S): T;

  /**
   * @summary Transforma un arreglo de entidades del tipo `S` a un arreglo del tipo `T`.
   * @param array Arreglo de entidades fuente a transformar.
   * @returns Arreglo transformado al tipo destino `T`.
   */
  transform(array: S[]): T[];

  /**
   * @summary Transforma una entidad o un arreglo de entidades del tipo `S` a su respectivo tipo(s) destino(s) `T`.
   * @param entityOrArray Entidad o arreglo de entidades fuente a transformar.
   * @returns Entidad o arreglo transformado(s) al tipo destino `T`.
   */
  transform(entityOrArray: S | S[]): T | T[];
}
