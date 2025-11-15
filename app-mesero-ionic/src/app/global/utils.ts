import { ICategory, IProduct } from "../pages/admin/store/admin.interface";
import { ROLES } from "./constans";

export const formatTwoDigits = (numero: number): string => {
  return numero < 10 ? `0${numero}` : `${numero}`;
};

export const rolToString = (rol: string): string => {
  switch (rol) {
    case ROLES.USUARIO_ADMIN:
      return 'Administrador';
    case ROLES.USUARIO_CLIENTE:
      return 'Cliente';
    case ROLES.USUARIO_CAJERO:
      return 'Cajero';
    case ROLES.USUARIO_MOZO:
      return 'Mesero';
    case ROLES.USUARIO_COCINERO:
      return 'Cocinero';
    default:
      return 'Desconocido';
  }
};

/**
 * Organiza las categorías en una jerarquía de 2 niveles (padre -> hijos)
 * y asigna productos a sus respectivas categorías.
 *
 * @param categories - Lista plana de categorías con posible jerarquía (cada una puede tener un category_categoryid)
 * @param products - Lista de productos que contienen un product_categoryid para asociarse a una categoría
 * @returns Lista de categorías principales (nivel 1), cada una con sus subcategorías (nivel 2) y productos correspondientes
 */
export const organizeCategories = (
  categories: ICategory[],
  products: IProduct[]
): ICategory[] => {

  // Inicializar propiedades extra
  for (const category of categories) {
    category.subcategories = [];
    category.products = [];
    category.numero_productos = 0;
  };

  // Crear mapa manualmente
  const categoryMap: { [key: string]: ICategory } = {};
  for (const cat of categories) {
    categoryMap[cat.category_id] = cat;
  };

  // Agrupar subcategorías
  for (const category of categories) {
    if (category.category_categoryid !== '0') {
      const parent = categoryMap[category.category_categoryid];
      if (parent) parent.subcategories!.push(category);
    };
  };

  // Asignar productos
  for (const product of products) {
    const category = categoryMap[product.category_id];
    if (category) category.products!.push(product);
  };

  // Contar productos por categoría y sus subcategorías
  for (const category of categories) {
    category.numero_productos = category.products!.length;
    for (const subcategory of category.subcategories!) {
      category.numero_productos += subcategory.products!.length;
      subcategory.numero_productos = subcategory.products!.length;
    };
  }

  // Retornar categorías padre
  return categories.filter(cat => cat.category_categoryid === '0');
};

export const organizeProducts = (
  products: IProduct[],
  categories: ICategory[]
): IProduct[] => {
  // Crear un mapa de categorías por ID
  const categoryMap: { [key: string]: ICategory } = {};
  for (const category of categories) {
    categoryMap[category.category_id] = category;
  };

  // dentro de cada producto, asignar la categoría si es hija debe ser asi categoria > subcategoría
  // si no solo Categoría en string para el frontend
  for (const product of products) {

    // Validamos si no tiene imagen le colocamos una por defecto
    if (!product.product_urlimage || product.product_urlimage === '') {
      product.product_urlimage = 'assets/img/default-product.png';
    }

    const category = categoryMap[product.category_id];
    if (category) {
      if (category.category_categoryid !== '0') {
        // Si es subcategoría, asignar la categoría padre
        product.category_txt = categoryMap[category.category_categoryid].category_name + ' > ' + category.category_name;
      } else {
        // Si es categoría principal, asignar su propio nombre
        product.category_txt = "Categoria: "+category.category_name;
      }
    } else {
      // Si no se encuentra la categoría, asignar un valor por defecto
      product.category_txt = 'Sin categoría';
    }
  };

  // Retornar los productos con sus categorías asignadas
  return products.map(product => ({
    ...product,
  }));
};

// Funcion que recibe un fecha puede ser date o string y retorna un string con el formato 00:00:00 del tiempo  transcurrido desde esa fecha hasta el momento actual
export const getTimeElapsed = (date: Date | string): string => {

  if (!date || date === '0000-00-00 00:00:00' || date === '0000-00-00') {
    return '00:00:00';
  }

  const now = new Date();
  const startDate = typeof date === 'string' ? new Date(date) : date;
  const elapsed = now.getTime() - startDate.getTime();

  const seconds = Math.floor(elapsed / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    return `${formatTwoDigits(days)}:${formatTwoDigits(hours % 24)}:${formatTwoDigits(minutes % 60)}:${formatTwoDigits(seconds % 60)}`;
  };
  return `${formatTwoDigits(hours % 24)}:${formatTwoDigits(minutes % 60)}:${formatTwoDigits(seconds % 60)}`;
};

// funcion que recibe un fecha puede ser date o string y retorna un string con el formato 00:00:00 del tiempo  transcurrido desde esa fecha hasta el momento actual
// Hace 15 min
export const getTimeElapsedShort = (date: Date | string): string => {

  if (!date || date === '0000-00-00 00:00:00' || date === '0000-00-00') {
    return '0 min';
  }

  const now = new Date();
  const startDate = typeof date === 'string' ? new Date(date) : date;
  const elapsed = now.getTime() - startDate.getTime();

  const seconds = Math.floor(elapsed / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    return `${hours} h`;
  } else if (minutes > 0) {
    return `${minutes} min`;
  } else {
    return `${seconds} seg`;
  }
};

