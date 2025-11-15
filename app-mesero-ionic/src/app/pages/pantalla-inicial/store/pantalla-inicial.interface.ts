import { NO, SI } from "src/app/global/constans";

/**
 * @typedef IMesaPedidos
 * @property {string} tablee_id - identificadoor de la mesa.
 */
export type IMesaPedidos = {
  tablee_id: string;
};

/**
 * @typedef IMesaSalones
 * @property {string} lounge_id - id del salon.
 */
export type IMesaSalones = {
  lounge_id: string;
  esGestion: typeof SI | typeof NO;
};

/**
 * @typedef IMesa
 * @property {string} tablee_id - Identificador único de la mesa.
 * @property {string} customer_id - Identificador del cliente asociado.
 * @property {string} lounge_id - Identificador del salón al que pertenece la mesa.
 * @property {string} tablee_mozoid - Identificador del mozo asignado a la mesa.
 * @property {string} tablee_mozo - Nombre del mozo asignado.
 * @property {string} tablee_name - Nombre de la mesa.
 * @property {string} tablee_state - Estado actual de la mesa.
 * @property {string} tablee_numberorders - Cantidad de órdenes registradas en la mesa.
 * @property {string} tablee_comment - Comentarios asociados a la mesa.
 */
export type IMesa = {
  tablee_id: string;
  customer_id: string;
  lounge_id: string;
  tablee_mozoid: string;
  tablee_mozo: string;
  tablee_name: string;
  tablee_state: string;
  tablee_numberorders: string;
  tablee_comment: string;
};

