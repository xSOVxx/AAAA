import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';

/**
 * @summary Servicio para mostrar mensajes toast en la aplicación.
 * @description Proporciona métodos genéricos y específicos para mostrar toasts
 *      con diferentes estilos y posiciones utilizando Ionic ToastController.
 */
@Injectable({
  providedIn: 'root',
})
export class ToastService {
  constructor(private toastController: ToastController) {}

  /**
   * @summary Muestra un toast con mensaje, clase CSS, duración y posición personalizados.
   * @param message Texto que se mostrará en el toast.
   * @param cssClass Clase CSS que define el estilo (color, etc.) del toast.
   * @param duration Tiempo en milisegundos que dura visible el toast. Por defecto 2000ms.
   * @param position Posición donde se muestra el toast: 'top', 'bottom' o 'middle'. Por defecto 'top'.
   */
  async showToast(
    message: string,
    cssClass: string,
    duration = 2000,
    position: 'top' | 'bottom' | 'middle' = 'bottom'
  ) {
    const toast = await this.toastController.create({
      message,
      duration,
      cssClass,
      position,
    });
    await toast.present();
  }

  /**
   * @summary Muestra un toast con estilo de éxito.
   * @param message Texto del mensaje de éxito.
   */
  async showSuccess(message: string) {
    await this.showToast(message, 'toast-success');
  }

  /**
   * @summary Muestra un toast con estilo de advertencia.
   * @param message Texto del mensaje de advertencia.
   */
  async showWarning(message: string) {
    await this.showToast(message, 'toast-warning');
  }

  /**
   * @summary Muestra un toast con estilo de error.
   * @param message Texto del mensaje de error.
   */
  async showError(message: string) {
    await this.showToast(message, 'toast-error');
  }

  /**
   * @summary Muestra un toast con estilo informativo.
   * @param message Texto del mensaje informativo.
   */
  async showInfo(message: string) {
    await this.showToast(message, 'toast-info');
  }
}
