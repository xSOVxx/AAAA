/**
 * @typedef ICocina
 * @property {string} store_id - identificadoor de la tienda.
 */
export type ICocina = {
  store_id: string;
};

/**
 * @typedef ICreateSalon
 * @property {string} store_id - identificador de la tienda.
 * @property {string} lounge_name - nombre del salón.
 * @property {number} cantidad_mesas - cantidad de mesas en el salón.
 */
export type ICreateSalon = {
  store_id?: string;
  lounge_id?: string;
  lounge_name: string;
  cantidad_mesas: number;
};

/**
 * @typedef ICreateCategory
 * @property {string} category_id - identificador de la categoría.
 * @property {string} category_name - nombre de la categoría.
 * @property {string} category_categoryid - identificador de la categoría padre.
 * @property {string} category_urlimage - url de la imagen de la categoría.
 * @property {string} category_state - estado de la categoría.
 * 
 */
export type ICreateCategory = {
  category_id?: string;
  category_name: string;
  category_categoryid: string;
  category_urlimage: string;
  category_state: string;
};

/**
 * @typedef IProduct
 * @property {string} product_id - identificador del producto.
 * @property {string} product_name - nombre del producto.
 * @property {string} product_categoryid - identificador de la categoría del producto.
 * @property {string} product_price - precio del producto.
 * @property {string} product_description - descripción del producto.
 * @property {string} product_urlimage - url de la imagen del producto.
 * @property {string} product_state - estado del producto.
 * @property {number} product_stock - stock del producto.
 * */
export type IProduct = {
  product_id?: string;
  product_name: string;
  category_id: string;
  product_price: string;
  product_description: string;
  product_urlimage: string;
  product_state: string;
  product_stock: number;
  category_txt?: string; // Texto para búsqueda
};

export interface ICategory {
  category_id: string;
  category_name: string;
  category_categoryid: string;
  category_urlimage: string | null;
  category_state: string;
  subcategories?: ICategory[];
  products?: IProduct[];
  numero_productos?: number;
  subcategories_count?: number;
};

/**
 * @typedef ICustomer
 * @property {string} customer_id
   @property {string} customer_name
   @property {string} customer_email
   @property {string} customer_phone
   @property {string} customer_address
   @property {string} customer_country
   @property {string} customer_typedocument
   @property {string} customer_numberdocument
   @property {string} customer_birthdate
   @property {string} customer_registrationdate
   @property {string} customer_state
 * */
export type ICustomer = {
  customer_id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string;
  customer_country: string;
  customer_typedocument: string;
  customer_numberdocument: string;
  customer_birthdate?: string;
  customer_registrationdate?: string;
  customer_state: string;
};

/**
 * @typedef IUser
 * @property {string} user_id - identificador del usuario.
 * @property {string} user_name - nombre del usuario.
 * @property {string} user_email - correo electrónico del usuario.
 * @property {string} user_password - contraseña del usuario.
 * @property {string} user_role - rol del usuario (admin, user, etc.).
 * @property {string} user_state - estado del usuario (activo, inactivo).
 * */
export type IUser = {
  user_id?: string;
  user_name: string;
  user_email: string;
  user_password: string;
  user_role: string;
  user_state: string;
};

/**
 * @typedef IOrder
 * @property {string} order_id - identificador de la orden.
 * @property {string} customer_id - identificador del cliente.
 * @property {string} tablee_id - identificador de la mesa.
 * @property {string} orderr_mozoid - identificador del mozo.
 * @property {string} orderr_mozo - nombre del mozo.
 * @property {string} orderr_state - estado de la orden.
 * @property {number} orderr_total - total de la orden.
 * @property {string} orderr_date - fecha de la orden.
 * @property {string} orderr_productid - identificador del producto.
 * @property {string} orderr_productname - nombre del producto.
 * @property {number} orderr_price - precio del producto.
 * @property {number} orderr_quantity - cantidad del producto.
 * @property {number} orderr_amount - monto total de la orden.
 * @property {string} [orderr_note] - nota adicional de la orden (opcional).
 */
export type IOrder = {
  orderr_id?: string;
  customer_id?: string;
  tablee_id?: string;
  orderr_mozoid?: string;
  orderr_mozoname?: string;
  orderr_state?: string;
  orderr_datecreation?: string;
  orderr_productid: string;
  orderr_productname: string;
  orderr_price: number;
  orderr_quantity: number;
  orderr_amount: number;
  orderr_note: string;
  productoBusqueda?: any;
};