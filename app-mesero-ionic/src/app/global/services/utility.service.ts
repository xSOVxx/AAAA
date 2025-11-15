import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import * as moment from 'moment';
import {
    HTTP_RESPONSE,
    TYPES_DIFFICULTY,
} from '../constans';
import { DomSanitizer } from '@angular/platform-browser';
import { CoreRequest } from '../store/core.request';
import { LoadingController } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { myUploaderFile, urlToFile } from '../cloudinary';
import { ToastService } from './toast.service';

/**
 * @summary Servicio utilitario que proporciona funciones auxiliares para manejo de fechas,
 *          validaciones, formato de datos, generación de UUIDs, colores aleatorios y manejo de imágenes.
 * @description Contiene métodos para manipulación de datos, formateo de fechas con moment.js,
 *              validación de correos, gestión de rangos de fechas, generación de UUID, selección de colores,
 *              y carga de imágenes, entre otros.
 */
@Injectable({
    providedIn: 'root',
})
export class UtilityService {
    HTTP_RESPONSE = HTTP_RESPONSE;

    constructor(
        @Inject(PLATFORM_ID) private platformId: Object,
        private sanitizer: DomSanitizer,
        private coreRequest: CoreRequest,
        private loadingCtrl: LoadingController,
        private toastService: ToastService
    ) {}

    /**
     * @summary Actualiza valores de variables con datos recibidos.
     * @param currentVariables Objeto con variables actuales que serán actualizadas.
     * @param currentDatos Datos que se usarán para actualizar las variables.
     * @returns Objeto con variables actualizadas.
     */
    public parseDataFromRequest(currentVariables: any, currentDatos: any) {
        Object.keys(currentVariables).forEach((key) => {
            currentVariables[key].value = currentDatos[key];
        });
        return currentVariables;
    }

    /**
     * @summary Actualiza la propiedad 'fecha' de las variables con la correspondiente en los datos.
     * @param currentVariables Objeto con variables actuales.
     * @param currentDatos Objeto con datos para actualizar.
     * @returns Variables actualizadas con fecha modificada.
     */
    public _parseDataFromRequest(currentVariables: any, currentDatos: any) {
        if (typeof currentVariables === 'object' && currentVariables !== null) {
            currentVariables.fecha.value = currentDatos.fecha;
        }
        return currentVariables;
    }

    /**
     * @summary Actualiza variables con datos solo si están definidos.
     * @param currentVariables Variables a actualizar.
     * @param currentDatos Datos de origen.
     * @returns Variables actualizadas condicionalmente.
     */
    public parseDataFromRequestv2(currentVariables: any, currentDatos: any) {
        Object.keys(currentVariables).forEach((key) => {
            if (currentDatos[key] != undefined) {
                currentVariables[key].value = currentDatos[key];
            }
        });
        return currentVariables;
    }

    /**
     * @summary Transforma variables para preparar parámetros para petición a base de datos.
     * @param currentVariables Variables con valores.
     * @returns Objeto con parámetros formateados para BD.
     */
    public parseDataToRequest(currentVariables: any) {
        let params: any = {};
        Object.keys(currentVariables).forEach((key) => {
            params[key] = this.parseFormatToBDDate(key, currentVariables[key].value);
        });
        return params;
    }

    /**
     * @summary Formatea fechas para almacenamiento en BD con formato 'YYYY-MM-DD'.
     * @param nameKey Nombre de la clave a evaluar para formateo.
     * @param valor Valor a formatear.
     * @returns Valor formateado o el original si no aplica.
     */
    public parseFormatToBDDate(nameKey: string, valor: any) {
        if (nameKey.includes('fecha') && valor != null && valor != '') {
            try {
                return moment(valor).format('YYYY-MM-DD');
            } catch (e) {
                return valor;
            }
        }
        return valor;
    }

    /**
     * @summary Limpia errores y valores de un formulario representado en un objeto.
     * @param currentVariables Variables del formulario.
     * @param error Indica si solo limpiar errores (true) o también valores (false).
     * @returns Variables limpias.
     */
    public limpiarFormularioGeneral(currentVariables: any, error = false) {
        Object.keys(currentVariables).forEach((key) => {
            currentVariables[key].error = false;
            currentVariables[key].message = '';
            if (!error) {
                currentVariables[key].value = null;
            }
        });
        return currentVariables;
    }

    /**
     * @summary Obtiene la fecha y hora actual formateada.
     * @returns Fecha actual en formato 'YYYY-MM-DD HH:mm:ss'.
     */
    public static obtenerFechaActual() {
        return moment().format('YYYY-MM-DD HH:mm:ss');
    }

    /**
     * @summary Formatea una fecha para vista sin hora.
     * @param fecha Fecha a formatear.
     * @returns Fecha en formato 'DD/MM/YYYY'.
     */
    public static getFormatDateViewWithoutHour(fecha: any) {
        return moment(fecha).format('DD/MM/YYYY');
    }

    /**
     * @summary Formatea fecha para almacenamiento en BD con formato configurable.
     * @param fecha Fecha a formatear.
     * @param formato Formato deseado (por defecto 'YYYY-MM-DD HH:mm:ss').
     * @returns Fecha formateada.
     */
    public getFormatDateToBD(fecha: any, formato = 'YYYY-MM-DD HH:mm:ss') {
        return moment(fecha).format(formato);
    }

    /**
     * @summary Suma horas a la fecha/hora actual y devuelve solo la hora.
     * @param horas Número de horas a agregar.
     * @returns Hora en formato 'HH:mm'.
     */
    public agregarHoraAFechaActual(horas: number) {
        return moment().add(horas, 'hours').format('HH:mm');
    }

    /**
     * @summary Genera un UUID aleatorio.
     * @returns UUID generado como cadena.
     */
    public static createUUID() {
        let dt = new Date().getTime();
        return 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            let r = (dt + Math.random() * 16) % 16 | 0;
            dt = Math.floor(dt / 16);
            return (c == 'x' ? r : (r & 0x3) | 0x8).toString(16);
        });
    }

    /**
     * @summary Obtiene la ubicación actual usando Geolocation API.
     * @returns Objeto con latitud y longitud, inicialmente null.
     */
    public obtenerUbicacionActual() {
        const UBICACION = {
            latitude: null,
            longitude: null,
        };

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position: any) => {
                UBICACION.latitude = position.coords.latitude;
                UBICACION.longitude = position.coords.longitude;
            });
        }
        return UBICACION;
    }

    /**
     * @summary Formatea una fecha ISO a un string legible en español.
     * @param fechaISO Fecha en formato ISO.
     * @returns Fecha formateada tipo 'día de mes del año'.
     */
    public formatFechaPersonalizada(fechaISO: string) {
        const fecha = new Date(fechaISO);

        const dia = fecha.getDate();
        const meses = [
            'enero',
            'febrero',
            'marzo',
            'abril',
            'mayo',
            'junio',
            'julio',
            'agosto',
            'septiembre',
            'octubre',
            'noviembre',
            'diciembre',
        ];
        const mes = meses[fecha.getMonth()];
        const anio = fecha.getFullYear();

        return `${dia} de ${mes} del ${anio}`;
    }

    /**
     * @summary Valida si un string es un correo electrónico válido.
     * @param email Email a validar.
     * @returns True si es válido, false si no.
     */
    isValidEmail(email: string): boolean {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    }

    /**
     * @summary Establece un rango de fechas desde el primer hasta el último día del mes actual.
     * @returns Array con la fecha inicial y final del mes actual.
     */
    setDateRange() {
        const currentDate = new Date();

        const startOfMonth = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            1
        );

        const endOfMonth = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth() + 1,
            0
        );

        return [startOfMonth, endOfMonth];
    }

    /**
     * @summary Devuelve el primer mensaje del array si existe, o un mensaje auxiliar si el array es nulo o vacío.
     * @param messages Array de strings con mensajes que se quieren validar.
     * @param fallbackMessage Mensaje auxiliar que se retorna si el array está vacío o es nulo.
     * @returns Primer mensaje del array o el mensaje auxiliar.
     */
    public getResponseMessage(
        messages: string[] | null,
        fallbackMessage: string
    ): string {
        if (messages && messages.length > 0) {
            return messages[0];
        }
        return fallbackMessage;
    };

    public async mostrarLoading(mensaje: string = 'Cargando...') {
        const loading = await this.loadingCtrl.create({
            message: mensaje,
            spinner: 'crescent', // Puedes usar también 'dots', 'bubbles', etc.
            backdropDismiss: false // evita que se cierre si el usuario toca fuera
        });

        await loading.present();

        return loading; // Devuelve el loading para cerrarlo luego
    };

    public async takePhoto(): Promise<any | null> {
        try {
        const capturedPhoto = await Camera.getPhoto({
            resultType: CameraResultType.Uri,
            source: CameraSource.Camera,
            quality: 100
        });
            // return capturedPhoto?.webPath ?? null;
            if(capturedPhoto?.webPath){
                // Subirmos la imagen a cloudinary
                const loading = await this.mostrarLoading('Subiendo imagen...');
                const file = await urlToFile(capturedPhoto?.webPath, 'image.jpg', 'image/jpeg');
                const image = await myUploaderFile(file);
                loading.dismiss();
                if (image) {
                    return image;
                }else {
                    this.toastService.showError('Error al subir la imagen, por favor intente nuevamente');
                    return null;
                };

            }else{
                // Si no se tomó la foto, puedes manejarlo aquí
                console.warn('No se tomó la foto');
                return null;
            }
        } catch (error) {
            console.warn('No se tomó la foto o hubo un error:', error);
            return null;
        }
    };

};
