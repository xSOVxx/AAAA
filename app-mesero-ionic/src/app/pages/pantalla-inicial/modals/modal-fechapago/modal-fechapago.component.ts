import { Component, OnInit } from '@angular/core';
import { IonDatetime, IonDatetimeButton,  ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-fechapago',
  templateUrl: './modal-fechapago.component.html',
  styleUrls: ['./modal-fechapago.component.scss'],
})
export class ModalFechapagoComponent  implements OnInit {
  // Variables
    fechaSeleccionada = {
      dia: 0,
      mes: '',
      anio: 0
    };
  
    fechaISO: string = new Date().toISOString(); // Fecha inicial en formato ISO
  
    // Arrays
    meses = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
  
    constructor(
      private modalController: ModalController
    ) {
      this.inicializarFecha();
    }
  
    ngOnInit() {}

    // metods 

    inicializarFecha() {
      const fecha = new Date(this.fechaISO);
      this.fechaSeleccionada = {
        dia: fecha.getDate(),
        mes: this.meses[fecha.getMonth()], // Obtener el mes por nombre
        anio: fecha.getFullYear()
      };
    }
  
    actualizarFecha(event: any) {
      const fecha = new Date(event.detail.value);
      this.fechaSeleccionada = {
        dia: fecha.getDate(),
        mes: this.meses[fecha.getMonth()], // Obtener el mes por nombre
        anio: fecha.getFullYear()
      };
    }

 

  cancelar(){
    this.modalController.dismiss();
  
  }
  aceptar(){
    this.modalController.dismiss();

  }
}
