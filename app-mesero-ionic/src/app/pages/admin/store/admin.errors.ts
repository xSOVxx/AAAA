/**
 * @summary Enum con mensajes de error relacionados con la sesión de usuario.
 * @description Contiene mensajes específicos para errores de credenciales y errores generales de conexión.
 */
export enum SesionError {
    /** Mensaje para credenciales inválidas en inicio de sesión */
    CredencialesInvalidas = 'Los datos de inicio de sesión son incorrectos.',
    /** Mensaje para errores generales de conexión al servidor */
    General = 'No se pudo conectar al servidor',
}

/**
 * @summary Enum con mensajes de error durante el proceso de cierre de sesión.
 */
export enum SesionLogoutError {
    /** Mensaje para error general al cerrar sesión */
    General = 'No se pudo cerrar sesion',
}

/**
 * @summary Enum con mensajes de error para la verificación de restablecimiento de contraseña.
 * @description Errores ocurridos al verificar el correo en el proceso de reset password.
 */
export enum SesionVerifyResetPassword {
    /** Mensaje para error general de conexión al verificar el correo */
    General = 'No se pudo conectar al servidor para verificar el correo',
}

/**
 * @summary Enum con mensajes de error para la verificación del token en restablecimiento de contraseña.
 */
export enum SesionVerifyResetToken {
    /** Mensaje para error general de conexión al verificar el token */
    General = 'No se pudo conectar al servidor para verificar el correo',
}

/**
 * @summary Enum con mensaje de error general para sesión.
 */
export enum SesionErrorGeneral {
    /** Mensaje para error general de conexión */
    General = 'No se pudo conectar al servidor',
}
