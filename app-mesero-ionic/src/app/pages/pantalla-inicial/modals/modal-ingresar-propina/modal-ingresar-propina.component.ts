import { Component, Input, OnInit } from '@angular/core';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { ModalController } from '@ionic/angular';
import { PAYMENT_MONTO, PAYMENT_PORCENTAJE } from 'src/app/global/constans';

@Component({
  selector: 'app-modal-ingresar-propina',
  templateUrl: './modal-ingresar-propina.component.html',
  styleUrls: ['./modal-ingresar-propina.component.scss'],
})
export class ModalIngresarPropinaComponent  implements OnInit {

  @Input() totalVenta: number = 0; 

  // Variables
  public isPercentage: boolean = false; // Indica si se está ingresando un porcentaje
  public monto: number = 0; // Monto real de la propina
  public mostrarMontoExtra: boolean = false; 
  public metodosDePago = [
    'Efectivo',
    //  'Tarjeta'
    ];
  public selectedMetodo: string = this.metodosDePago[0]; 
  public agregar: any;
  public tabs = [
    { nombre: 'Por monto', icono: ['far', 'money-bill'] as IconProp , id : PAYMENT_MONTO},
    { nombre: 'Por porcentaje', icono: ['far', 'percentage'] as IconProp , id : PAYMENT_PORCENTAJE }
  ];
  public selectedIndex1: number = 0;

  constructor(
    private modalController: ModalController,
  ) { };

  public ngOnInit() {};

  // Metods
  public seleccionarTabs(index: number) {
    this.selectedIndex1 = index;
    if (index === 1) {
      this.isPercentage = true; // Si selecciona "Por porcentaje"
      this.mostrarMontoExtra = true;
    } else {
      this.isPercentage = false; // Si selecciona "Por monto"
      this.mostrarMontoExtra = false;
    };
  };  

  public seleccionarMetodo(metodo: string) {
    this.selectedMetodo = metodo;
  };

  public closeModal(agregar: any) {
    this.modalController.dismiss();
  };

  public obtenerValueSeleccionado(value: any) {
    // this.montoSeleccionado = value.monto;
    
    // Si es porcentaje calcular el monto en base al total de la venta
    if (value.isPercentage) {
      const porcentaje = parseFloat(value.monto);
      this.monto = (porcentaje / 100) * this.totalVenta;
    } else {
      // Si es monto, simplemente asignar el valor
      this.monto = parseFloat(value.monto);
    };
  };

  public confirmarPropina() {
    if (this.monto <= 0 || isNaN(this.monto)) {
      return; // No hacer nada si no se ha seleccionado un monto
    };

    this.modalController.dismiss({ monto: this.monto });
  };

};
