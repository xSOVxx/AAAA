import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { AlertComponent } from '../alert/alert.component';
import { Router } from '@angular/router';
import { EstadoService } from '../../services/estado.service';

@Component({
  selector: 'app-modal-enviar',
  templateUrl: './modal-enviar.component.html',
  styleUrls: ['./modal-enviar.component.scss'],
})
export class ModalEnviarComponent  implements OnInit {
  // Variables
  quantity: number = 1;
  
  constructor(
    private loadingService : EstadoService,
    private modalController: ModalController,
    private router :Router
  ) { }

  ngOnInit() {}

// Metods
increase() {
  this.quantity++;
}
decrease() {
  if (this.quantity > 1) {
    this.quantity--;
  }
}
public closeModal() {
  this.modalController.dismiss();
}
// Modals
  public async confirmar() {
    this.closeModal(); // Cierra el modal actual
  
    const modal = await this.modalController.create({
      component: AlertComponent,
      cssClass: 'w300 hauto br8',
      componentProps: {
        title: 'El pedido se envió correctamente', 
        message: 'Cocina lo ha recepcionado con éxito.',
        type: 'success', 
        confirmText: 'Aceptar', 
        mostrarSuccess: true,
        mostrarMessage: true,
        mostrarCancelar: false,
      }
    });
  
    await modal.present();
    const { data } = await modal.onDidDismiss();
  
    if (data) {
      // console.log("Confirmado");

    // Datos de la mesa actual (debes pasarlos como parámetros)
    const seccion = "Salon principal"; // Esto debería venir dinámicamente
    const numero = "01"; // Número de mesa seleccionado
    const nuevoEstado = "1"; 

    // Notificar a PantallaInicialComponent del cambio
    this.loadingService.actualizarMesa(seccion, numero, nuevoEstado);

    // Redirigir a Pantalla Inicial
    this.router.navigate(['/pantalla-inicial']);
  } else {
    // console.log("Cancelado");
  }
  }
  
}
