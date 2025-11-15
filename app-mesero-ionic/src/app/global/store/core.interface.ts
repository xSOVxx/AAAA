/**
 * @typedef ICoreLogin
 * @property {string} usuario_nick - Nombre de usuario para el inicio de sesión.
 * @property {string} usuario_clave - Contraseña del usuario para el inicio de sesión.
 */
export type ICoreLogin = {
  user_email: string;
  user_password: string;
};

/**
 * @typedef ICoreLogout
 * @property {string} token - Token de sesión que identifica la sesión a cerrar.
 */
export type ICoreLogout = {
  token: string;
};
