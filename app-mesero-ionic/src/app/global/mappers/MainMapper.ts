import { IMapper } from "../interfaces/IMapper";

/**
 * @summary Clase abstracta base para mapeadores que transforman entidades de tipo `S` a tipo `T`.
 * @description Proporciona una implementación común para transformar tanto una entidad única
 *              como un arreglo de entidades utilizando un método abstracto `map`.
 * 
 * @template S Tipo de la entidad fuente.
 * @template T Tipo de la entidad destino.
 */
export abstract class MainMapper<S, T> implements IMapper<S, T> {
  /**
   * @summary Método abstracto que debe implementar la lógica de transformación de una entidad individual.
   * @param entity Entidad fuente a transformar.
   * @returns Entidad transformada al tipo destino `T`.
   */
  protected abstract map(entity: S): T;

  /**
   * @summary Transforma una única entidad del tipo `S` a `T`.
   * @param entity Entidad fuente a transformar.
   * @returns Entidad transformada al tipo destino `T`.
   */
  transform(entity: S): T;

  /**
   * @summary Transforma un arreglo de entidades del tipo `S` a un arreglo de `T`.
   * @param array Arreglo de entidades fuente a transformar.
   * @returns Arreglo transformado al tipo destino `T`.
   */
  transform(array: S[]): T[];

  /**
   * @summary Transforma una entidad o un arreglo de entidades del tipo `S` a su(s) correspondiente(s) tipo(s) `T`.
   * @param entityOrArray Entidad o arreglo de entidades fuente a transformar.
   * @returns Entidad o arreglo transformado(s) al tipo destino `T`.
   */
  transform(entityOrArray: S | S[]): T | T[] {
    return Array.isArray(entityOrArray)
      ? entityOrArray.map((item: S) => this.map(item))
      : this.map(entityOrArray);
  }
}
