import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
@Component({
  selector: 'app-detalle-pago',
  templateUrl: './detalle-pago.component.html',
  styleUrls: ['./detalle-pago.component.scss'],
})
export class DetallePagoComponent  implements OnInit {
  // Variables
  cuentasVisibles: { [key: string]: boolean } = {
    C1: false,
    C2: false
  };

// Arrays
  productos = [
    { cantidad: 2, nombre: 'Ceviche de mero', tipo: 'Personal', precio: 10.00 },
    { cantidad: 1, nombre: 'Arroz con mariscos', tipo: 'Familiar', precio: 25.00 },
    { cantidad: 3, nombre: 'Chaufa de pescado', tipo: 'Personal', precio: 15.00 }
  ];  
  
  detalles = [
    { label: 'Efectivo (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Tarjeta (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Yape (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Plin (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Izipay (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Subtotal:', valor: 'S/ 11.50', tipo: 'normal' },
    { label: 'Descuento:', valor: '-S/ 0.00', tipo: 'descuento' },
    { label: 'IGV (18%):', valor: 'S/ 0.50', tipo: 'normal' }
  ];

  constructor(
    private modalController: ModalController,
  ) { }

  ngOnInit() {}
// Metods
  toggleCuenta(cuenta: string) {
    this.cuentasVisibles[cuenta] = !this.cuentasVisibles[cuenta];
  }
}
