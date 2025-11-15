import { IconProp } from "@fortawesome/fontawesome-svg-core";

export enum RESPUESTAS_PETICION {
    ERROR_GENERAL = 'No se pudieron cargar los datos',
    ERROR = 'Hubo un error , intentelo nuevamente...',
    SUCCES = 'Cargando correctamente...',
    SIN_CONEXION = 'Perdida de Conexión, por favor intente nuevamente...',
}

export enum PETICION {
    SIN_INICIALIZAR = '1',
    EN_PROCESO = '2',
    FINALIZADA = '3',
}

export const HTTP_RESPONSE = {
    SUCCESS: '1',
    WARNING: '2',
    ERROR: '3',
    INFO: '4',
    HTTP_200_OK: '200',
    PERMISION_ERROR: '401',
    CODE_NOT_DEFINED: '601',
    MALFORMED_JSON: '701',
    ACCESS_DENIED: '403',
    OK: '200',
    BAD_REQUEST: '400',
};

export const PARAMS = {
    TODOS: '-1',
    ACTIVO: '1',
    INACTIVO: '0',
    SI: '1',
    NO: '0',
};

export const TIPO_APRENDIZAJE = {
    COMPLETA: 'Completa',
    EXPRESS: 'Express',
};

export const TYPE_MESSAGE = {
    SUCCESS: '1',
    WARNING: '2',
    ERROR: '3',
    INFO: '4',
};

export enum MESSAGE_VALIDATION {
    DOCUMENT_LADO = 'Falta Imagen en el documento',
    ONE_IMAGE = 'Ingrese solo una Imagen para el documento : ',
    TWO_IMAGE = 'Solo puede seleccionar un maximo de dos imagenes para el documento : ',
    IMAGE_TITLE = 'IMAGEN',
    FORMAT_IMAGE = "Solo puede subir imagenes en formato '.jpg', '.jpeg', '.png' ",
    SIZE_LIMIT_IMAGE = 'La imagen no debe exceder el tamaño de ',
    FORMAT_SIZE = 'mb',
    REGISTER_TITLE = 'REGISTRO',
    INCOMPLETE_DATA = 'Complete los datos.',
    IS_REQUIRED = 'Es obligatorio.',
    MAX = 'Maximo',
    MIN = 'Minimo',
    DIGITS = 'digitos',
    CHARACTERS = 'caracteres',
    PASSWORD_TITLE = 'Contraseña',
    PASSWORD_MESSAGE = 'Contraseña incorrecta .',
    CONFIRM = 'Aceptar',
    CANCEL = 'Cancelar',
    CONFIRM_STATUS_MESSAGE_CANCEL = '¿ Seguro que desea rechazar la solicitud ? ',
    CONFIRM_STATUS_MESSAGE_OK = '¿ Seguro que desea aceptar la solicitud ? ',
    FECHA = 'Ingrese todas las fechas',
    FECHAS_DINAMIC_EMPTY = 'Debe ingresar al menos una fecha',
    UNIDADES_TRABAJO_DINAMIC_EMPTY = 'Debe ingresar al menos una unidad de trabajo',
    UNIDADES_TRABAJO = 'Ingrese todas las unidades de trabajo',
    EMAIL_PASSWORD_MESSAGE = 'Ingrese un email valido y una contraseña mayor a 6 caracteres',
    EMAIL_PASSWORD = 'Email / Password',
    GRUPO_LV_DINAMIC_EMPTY = 'Debe ingresar al menos un Grupo de Lista Verificacion',
    LV_DINAMIC_EMPTY = 'Debe ingresar al menos una lista verificacion',
    GRUPO_LISTAS_VERIFICACION = 'Ingrese todas los Grupos de Lv',
    EMAIL_REQUIRED = 'Ingrese un email valido',
    PROPPORCIONARCORREOYCONTRASENA = 'Se debe proporcionar correo electrónico y contraseña.',
    AUXMESSAGESUCCESS = 'Operación completada exitosamente.',
    AUXMESSAGEWARNING = 'Advertencia: Se detectaron posibles problemas que requieren atención.',
    AUXMESSAGEERROR = 'Error: Algo salió mal. Por favor, inténtalo de nuevo más tarde.',
}
export const MENSAJE = {
    EXITO: 'Éxito',
    WARNING: 'Advertencia',
    ERROR: 'Error',
    INFO: 'Información',
    NOVALID: 'No válido',
};

export const TIPOS_MENSAJE_MESSAGESERVICE = {
    ERROR: 'error',
    EXITOSO: 'success',
    ADVERTENCIA: 'warn',
};
export interface FirebaseErrorMessages {
    [key: string]: string;
}
export const FIREBASEERRORMESSAGES: FirebaseErrorMessages = {
    'auth/invalid-email':
        'El formato de la dirección de correo electrónico es incorrecta.',
    'auth/user-not-found':
        'No hay ningún usuario registrado con este correo electrónico.',
    'auth/wrong-password': 'La contraseña es incorrecta.',
    'auth/email-already-in-use':
        'Ya existe una cuenta con este correo electrónico.',
    'auth/operation-not-allowed':
        'El acceso a este servicio no está permitido.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/too-many-requests':
        'Demasiadas solicitudes. Intenta de nuevo más tarde.',
    'auth/network-request-failed':
        'Error de red. Por favor, verifica tu conexión a Internet.',
    'auth/user-disabled': 'Este usuario ha sido deshabilitado.',
    'auth/missing-email': 'Se requiere una dirección de correo electrónico.',
    'auth/missing-password': 'Se requiere una contraseña.',
    'auth/invalid-action-code': 'El código de acción no es válido.',
    'auth/missing-action-code': 'Se requiere un código de acción.',
    'auth/invalid-email-verification-link':
        'El enlace de verificación de correo electrónico no es válido.',
    'auth/credential-already-in-use':
        'Las credenciales ya están en uso por otra cuenta.',
    'auth/session-expired':
        'La sesión ha expirado. Por favor, inicia sesión de nuevo.',
    'auth/invalid-verification-code': 'El código de verificación no es válido.',
    'auth/invalid-credential': 'Las credenciales proporcionadas son inválidas.',
    'auth/operation-not-supported-in-this-environment':
        'Esta operación no es compatible en este entorno.',
    'auth/unsupported-first-factor':
        'El primer factor de autenticación no es compatible.',
    default: 'Ha ocurrido un error desconocido. Por favor, inténtalo de nuevo.',
};

export const TYPES_DIFFICULTY = {
    FACIL: '1',
    NIVELMEDIO: '2',
    NIVELMEDIOALTO: '3',
    ACCESIBLEFACIL: '4',
};

export enum ACTION_CRUD {
    CREATE = '1',
    READ = '2',
    UPDATE = '3',
    DELETE = '4',
}
export enum ACTION_BOOKING {
    CONFIRMAR = '2',
    RECHAZAR = '4',
}
export const TYPE_OFFER = {
    TIPOOFERTA_VERTICAL: '1',
    TIPOOFERTA_HORIZONTAL: '2',
};

export const MESSAGE = {
  SUCCESS: 'Operación realizada con éxito.',
  WARNING: 'Atención: revise la información proporcionada.',
  ERROR: 'Ocurrió un error inesperado. Por favor, inténtelo nuevamente.',
  INFO: 'Información: proceso en curso, espere un momento.',
  LOGIN_SUCCESS: 'Inicio de sesión exitoso.',
  LOGIN_FAIL: 'Usuario o contraseña incorrectos.',
  LOGOUT_SUCCESS: 'Sesión cerrada correctamente.',
  LOADING: 'Cargando datos, por favor espere...',
};

export const ROLES = {
    USUARIO_ADMIN: '1',
    USUARIO_CLIENTE: '0',
    USUARIO_CAJERO: '2',
    USUARIO_MOZO: '3',
    USUARIO_COCINERO: '4',
};
export const  STATES = {
    ACTIVO: '1',
    INACTIVO: '0',
};

export const TIPO_DOCUMENTO_DNI = "1";
export const TIPO_DOCUMENTO_RUC = "2";
export const TIPO_DOCUMENTO = [
    { id: TIPO_DOCUMENTO_DNI, name: 'DNI' },
    { id: TIPO_DOCUMENTO_RUC, name: 'RUC' },
];

export const PAYMENT_METHODS = {
    TIPO_PAGO_EFECTIVO: '1',
    TIPO_PAGO_TARJETA: '2',
    TIPO_PAGO_YAPE: '3',
    TIPO_PAGO_PLIN: '4',
};
export const PAYMENT_METHODS_LABELS = {
    [PAYMENT_METHODS.TIPO_PAGO_EFECTIVO]: 'Efectivo',
    [PAYMENT_METHODS.TIPO_PAGO_TARJETA]: 'Tarjeta',
    // [PAYMENT_METHODS.TIPO_PAGO_YAPE]: 'Yape',
    // [PAYMENT_METHODS.TIPO_PAGO_PLIN]: 'Plin',
    [PAYMENT_METHODS.TIPO_PAGO_YAPE]: 'yape',
    [PAYMENT_METHODS.TIPO_PAGO_PLIN]: 'plin',
};

export const PAYMENT_METHODS_ICONS = {
    [PAYMENT_METHODS.TIPO_PAGO_EFECTIVO]: ['fal', 'coins'] as IconProp,
    [PAYMENT_METHODS.TIPO_PAGO_TARJETA]: ['fal', 'credit-card'] as IconProp,
    // [PAYMENT_METHODS.TIPO_PAGO_YAPE]: 'yape',
    // [PAYMENT_METHODS.TIPO_PAGO_PLIN]: 'plin',
};


export const PAYMENT_METHODS_COLORS = {
    [PAYMENT_METHODS.TIPO_PAGO_EFECTIVO]: 'default',
    [PAYMENT_METHODS.TIPO_PAGO_TARJETA]: 'default',
    [PAYMENT_METHODS.TIPO_PAGO_YAPE]: 'yape',
    [PAYMENT_METHODS.TIPO_PAGO_PLIN]: 'default',
};

export const PAYMENT_MONTO = '1';
export const PAYMENT_PORCENTAJE = '2';

export const SI = '1';
export const NO = '0';


// Estado de un pedido en cocina
export const ESTADO_PEDIDO_COCINA = {
    PEDIDO_PENDIENTE: '1',
    PEDIDO_DESPACHADO: '2',
    PEDIDO_AGOTADO: '3'
};

