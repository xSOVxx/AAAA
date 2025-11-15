import { Injectable } from '@angular/core';

/**
 * @summary Servicio para gestionar el almacenamiento local de la sesión de usuario.
 * @description Proporciona métodos para guardar, obtener, verificar y eliminar datos de sesión usando localStorage.
 */
@Injectable({
    providedIn: 'root',
})
export class AuthStorageService {
    constructor() {}

    /**
     * @summary Guarda un valor en localStorage con la clave especificada.
     * @param key Clave bajo la cual se guardará el valor.
     * @param value Valor a almacenar (se convierte a JSON).
     */
    public set(key: string, value: any): void {
        localStorage.setItem(key, JSON.stringify(value));
    }

    /**
     * @summary Verifica si existe una sesión válida almacenada.
     * @returns {Promise<boolean>} Promesa que resuelve a true si existe token válido, false en caso contrario.
     */
    async gethasSession(): Promise<boolean> {
        const session = JSON.parse(
            localStorage.getItem('session-app-mesero-rest') || '{}'
        );
        return !!session.token && session.token !== '';
    }

    /**
     * @summary Obtiene el token de sesión si existe.
     * @returns {Promise<any>} Promesa que resuelve al token si existe, o cadena vacía si no.
     */
    async hasSession(): Promise<any> {
        const session = JSON.parse(
            localStorage.getItem('session-app-mesero-rest') || '{}'
        );
        return session.token && session.token !== '' ? session.token : '';
    }

    /**
     * @summary Obtiene todos los datos de la sesión almacenada.
     * @returns {Promise<any>} Promesa que resuelve a un objeto con los datos de sesión o null si no existe.
     */
    async getDataSession(): Promise<any> {
        const session = JSON.parse(
            localStorage.getItem('session-app-mesero-rest') || '{}'
        );
        return session ?? null;
    }

    /**
     * @summary Guarda los datos completos de sesión en localStorage.
     * @param session Objeto con los datos de sesión a guardar.
     * @returns {Promise<any>} Promesa que indica finalización de la operación.
     */
    async saveDataSession(session: any): Promise<any> {
        localStorage.setItem('session-app-mesero-rest', JSON.stringify(session));
    }

    /**
     * @summary Elimina los datos de sesión almacenados.
     * @returns {Promise<any>} Promesa que indica finalización de la operación.
     */
    async deleteDataSession(): Promise<any> {
        localStorage.removeItem('session-app-mesero-rest');
    }

     /**
     * @summary obtener el rol del usuario almacenado en la sesión.
     * @returns {Promise<string>} Promesa que resuelve al rol del usuario o cadena vacía si no existe.
     * */
     async getRol(): Promise<string> {
        const session = JSON.parse(
            localStorage.getItem('session-app-mesero-rest') || '{}'
        );
        return session.user_rol && session.user_rol !== ''
        ? session.user_rol
        : '';
    };

};
