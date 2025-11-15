import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ToastService } from 'src/app/global/services/toast.service';
import { ICoreLogin } from 'src/app/global/store/core.interface';
import { CoreComponentStore } from 'src/app/global/store/core.store';

/**
 * @summary Componente de la página de inicio de sesión.
 * @description Gestiona la interfaz y lógica para que el usuario ingrese sus credenciales
 *              y maneja la navegación y mensajes asociados al login.
 */
@Component({
  selector: 'app-signin',
  templateUrl: './signin.page.html',
  styleUrls: ['./signin.page.scss'],
})
export class SigninPage implements OnInit {
  /** Store para manejar estado y acciones del core (sesión) */
  coreComponentStore = inject(CoreComponentStore);

  /** Servicio para toast */
  toastService = inject(ToastService);

  /** Controla la visibilidad de la vista */
  mostrarVista = false;

  /** Indica si se muestra la sección para recuperar contraseña */
  olvidasteContra: boolean = false;

  /** Tab seleccionado en la interfaz */
  selecciontabs = 'caja';

  /** Usuario ingresado */
  usuario_nick: string = '';

  /** Contraseña ingresada */
  usuario_clave: string = '';

  /** Usuario válido para comparación (demo) */
  usuarioValido: string = 'admin';

  /** Contraseña válida para comparación (demo) */
  contrasenaValida: string = 'admin';

  constructor(
    private router: Router,
    private toastController: ToastController
  ) {}

  /**
   * @summary Método del ciclo de vida OnInit.
   */
  ngOnInit() {}

  /**
   * @summary Cambia el tab seleccionado.
   * @param tab Identificador del tab a seleccionar.
   */
  seleccionar(tab: any) {
    this.selecciontabs = tab;
  }

  /**
   * @summary Al entrar a la página, reinicia el estado del store.
   */
  ionViewWillEnter() {
    this.usuario_nick = '';
    this.usuario_clave = '';
  }

  /**
   * @summary Inicia el proceso de inicio de sesión validando campos y despachando la acción.
   * @description Si los campos están vacíos, muestra mensaje de advertencia.
   *              Si están llenos, crea un objeto ICoreLogin y llama al efecto de login en el store.
   */
  iniciarSesion() {
    if (!this.usuario_nick && !this.usuario_clave) {
      this.toastService.showWarning('Ingrese datos los datos necesarios');
      return;
    }
    if (this.usuario_nick && this.usuario_clave) {
      const param: ICoreLogin = {
        user_email: this.usuario_nick,
        user_password: this.usuario_clave,
      };
      this.coreComponentStore.loginEffect(param);
    }
  }

  /**
   * @summary Actualiza la variable usuario_nick con el valor del input.
   * @param event Valor ingresado por el usuario.
   */
  ingresarUsuario(event: string) {
    this.usuario_nick = event;
  }

  /**
   * @summary Actualiza la variable usuario_clave con el valor del input.
   * @param event Valor ingresado por el usuario.
   */
  ingresarContrasena(event: string) {
    this.usuario_clave = event;
  }

  /**
   * @summary Vuelve a la pantalla principal ocultando el formulario de recuperación de contraseña.
   */
  volverALaPantallaPadre() {
    this.olvidasteContra = false;
  }

  /**
   * @summary Muestra el formulario de recuperación de contraseña.
   */
  olvidasteTUcontrasena() {
    this.olvidasteContra = true;
  }

  /**
   * @summary Muestra un mensaje toast en pantalla con un color personalizado.
   * @param mensaje Texto que se mostrará en el toast.
   * @param color Clase CSS que define el estilo y color del toast.
   */
  async mostrarMensaje(mensaje: string, color: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000,
      cssClass: color,
      position: 'top',
    });
    await toast.present();
  };

};
