import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { AlertComponent } from '../alert/alert.component';
import { Router } from '@angular/router';
import { EstadoService } from '../../services/estado.service';

@Component({
  selector: 'app-modal-precuenta',
  templateUrl: './modal-precuenta.component.html',
  styleUrls: ['./modal-precuenta.component.scss'],
})
export class ModalPrecuentaComponent  implements OnInit {

  constructor(
    private modalController: ModalController,
    private router : Router,
    private loadingService : EstadoService
  ) { }

  ngOnInit() {}

  // Metods
  public closeModal() { 
    this.modalController.dismiss();
  }
  
  // Modals
  public async confirmar() {
    const modal = await this.modalController.create({
      component: AlertComponent,
      cssClass: 'w300 hauto br8',
      componentProps: {
        title:'Impresión exitosa', 
        message:'La precuenta se imprimió con éxito.',
        type:'success', 
        confirmText:'Aceptar', 
        // cancelText:'Cancelar',
        mostrarCancelar: false,
        mostrarSuccess: true,
        mostrarMessage: true,
      }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      // Datos de la mesa actual (debes pasarlos como parámetros)
      const seccion = "Salon principal"; // Esto debería venir dinámicamente
      const numero = "01"; // Número de mesa seleccionado
      const nuevoEstado = "2"; 

      // Notificar a PantallaInicialComponent del cambio
      this.loadingService.actualizarMesa(seccion, numero, nuevoEstado);
      this.router.navigate(['/pantalla-inicial']);
      this.loadingService.mostrarSubcuentas = false;
    }
  }
  public async warning() {

    const modal = await this.modalController.create({
      component: AlertComponent,
      cssClass: 'w300 hauto br8',
      componentProps: {
        title:'Error de impresión', 
        message:'Verifique el firewall o la conectividad. ¿Desea volver a imprimir?',
        type:'warning', 
        confirmText:'Reimprimir', 
        cancelText:'Cancelar',
        // mostrarCancelar: false,
        mostrarWarning: true,
        mostrarMessage: true,
      }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.tiempoCargaP();
      this.loadingService.mostrarSubcuentas = false; 
    }
  }
  tiempoCargaP(){
    this.closeModal()
    this.loadingService.activarCarga(); // Envía evento al padre

    setTimeout(() => {
      this.confirmar();
      
    }, 1000);
  }
  tiempoCargaP1(){
    this.closeModal()
    this.loadingService.activarCarga(); // Envía evento al padre

    setTimeout(() => {
      this.warning();
      
    }, 1000);
  }
}
