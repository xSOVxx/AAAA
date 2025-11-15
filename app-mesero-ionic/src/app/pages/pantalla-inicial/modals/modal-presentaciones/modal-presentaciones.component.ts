import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-presentaciones',
  templateUrl: './modal-presentaciones.component.html',
  styleUrls: ['./modal-presentaciones.component.scss'],
})
export class ModalPresentacionesComponent  implements OnInit {

  // Variables
  cantidad: number = 1;
  
    constructor(
      private modalController: ModalController
    ) { }
  
    ngOnInit() {}

    // Metods
  incrementar() {
    this.cantidad++;
  }
  decrementar() {
    if (this.cantidad > 1) {
      this.cantidad--;
    }
  }
  validarCantidad() {
    if (this.cantidad < 1 || !this.cantidad) {
    }
  }


  public closeModal() {
    this.modalController.dismiss();
  }

}
