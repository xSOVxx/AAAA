import { Component, inject, Input, OnInit, SimpleChanges } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { PAYMENT_METHODS, PAYMENT_METHODS_LABELS } from 'src/app/global/constans';
import { ToastService } from 'src/app/global/services/toast.service';

@Component({
  selector: 'app-modal-metodo-pago',
  templateUrl: './modal-metodo-pago.component.html',
  styleUrls: ['./modal-metodo-pago.component.scss'],
})
export class ModalMetodoPagoComponent  implements OnInit {

  // Inyecciones
  private toastService = inject(ToastService);

  // Inputs
  @Input() metodoSeleccionado: string = '';
  @Input() totalVenta: number = 0; // Total de la venta
  @Input() tarjetas: any[] = [];
  @Input() mostrarTarjetas: boolean = false; // Para mostrar u ocultar el componente de tarjetas

  // Variables
  public tarjetaSeleccionada: any = null;

  // Constantes
  public PAYMENT_METHODS = PAYMENT_METHODS;
  public PAYMENT_METHODS_LABELS = PAYMENT_METHODS_LABELS;

  // Variables
  public metodosDePago = [
    PAYMENT_METHODS.TIPO_PAGO_EFECTIVO,
    PAYMENT_METHODS.TIPO_PAGO_TARJETA
    // 'Efectivo', 
    // 'Tarjeta', 
    // 'Descuento'
  ];
  public selectedMetodo: string = '';
  public montos: any[] = [
    { valor: 'EXACTO', monto: this.totalVenta},
    { valor: 'S/10.00', monto: 10 },
    { valor: 'S/20.00', monto: 20 },
    { valor: 'S/50.00', monto: 50 },
    { valor: 'S/100.00', monto: 100 }
  ]; 

  public porcentajes: string[] = ['5%', '10%', '20%', '30%', '50%'];
  public selectedIndex1: number = 0;
  public montoSeleccionado: number = this.montos[0].monto; // Monto seleccionado por defecto
  public selectedDescuento: string = 'porcentaje'; // Opción por defecto


  constructor(
    private modalController : ModalController
  ) { }

  public ngOnInit() {
    this.montos[0].monto = this.totalVenta; // Actualizar el monto exacto al total de la venta
    this.montos[0].valor = 'EXACTO'; // Asegurar que el primer monto sea "EXACTO"
    this.montoSeleccionado = this.totalVenta; // Inicializar el monto seleccionado
    this.selectedMetodo = this.metodoSeleccionado;
  };

  // METODOS DE PAGO 
  public seleccionarMetodo(metodo: string) {
    this.selectedMetodo = metodo;
  
    // if (metodo !== 'Descuento') {
    //   this.selectedDescuento = '';
    //   this.selectedIndex1 = 0;
    //   setTimeout(() => {
    //     this.montoSeleccionado = 'S/0.00';
    //     this.montos = ['EXACTO', 'S/10.00', 'S/20.00', 'S/50.00', 'S/100.00'];
    //   }, 10);
    // } 
  };

  // SELECCIONAR TARJETA
  public seleccionarTarjeta(tarjeta: any) {
    this.tarjetaSeleccionada = tarjeta;
  };

  // MONTOS
  public seleccionarMonto(index: number) {
    this.selectedIndex1 = index;
    this.montoSeleccionado = this.montos[index].monto; // Actualizar el monto seleccionado
  };

   public obtenerValueSeleccionado(value: any) {
    // this.montoSeleccionado = value.monto;
    
    // Si es porcentaje calcular el monto en base al total de la venta
    if (value.isPercentage) {
      const porcentaje = parseFloat(value.monto);
      this.montoSeleccionado = (porcentaje / 100) * this.totalVenta;
    } else {
      // Si es monto, simplemente asignar el valor
      this.montoSeleccionado = parseFloat(value.monto);
    };
  };

  // CUANDO ESTEN EN DESCUENTO Y SELECCIONES CUPON
  public seleccionarDescuento(tipo: string) {
    this.selectedDescuento = tipo;
    if (tipo === 'soles') {
      // Eliminar 'EXACTO' de los montos
      this.montos = ['S/10.00', 'S/20.00', 'S/50.00', 'S/100.00'];
    } else if (tipo === 'porcentaje') {
      // Reemplazar montos con los valores de porcentaje
      this.montos = [...this.porcentajes];
    } else {
      // Restaurar montos originales cuando no es descuento
      this.montos = ['EXACTO', 'S/10.00', 'S/20.00', 'S/50.00', 'S/100.00'];
    }
    this.selectedIndex1 = 0;
    this.montoSeleccionado = this.montos[0];
    
  };

// Modals
  public closeModal(mensaje: string) {
    this.modalController.dismiss({
      resultado: mensaje
    });
  };

  public confirmarMetodoPago() {

    // El monto seleccionado no puede ser 0
    if (this.montoSeleccionado <= 0) {
      // Si el monto seleccionado es 0 o menor, mostrar un mensaje de error
      this.toastService.showError('El monto seleccionado debe ser mayor a 0');
      return;
    };

    // Validar que se haya seleccionado un método de pago
    if (!this.selectedMetodo) {
      // Si no se ha seleccionado un método, mostrar un mensaje de error
      this.toastService.showError('Debe seleccionar un método de pago');
      return;
    }
    // Si es por pago tarjeta, validar que se haya seleccionado una tarjeta
    if (this.selectedMetodo === PAYMENT_METHODS.TIPO_PAGO_TARJETA && !this.tarjetaSeleccionada) {
      // Si no se ha seleccionado una tarjeta, mostrar un mensaje de error
      this.toastService.showError('Debe seleccionar una tarjeta');
      return;
    };

    // Si es tarjeta no me puedo pasar del monto restante
    if( (this.selectedMetodo === PAYMENT_METHODS.TIPO_PAGO_TARJETA  || this.selectedMetodo === PAYMENT_METHODS.TIPO_PAGO_YAPE
      || this.selectedMetodo === PAYMENT_METHODS.TIPO_PAGO_PLIN)
      && this.montoSeleccionado > this.totalVenta) {
      // Si el monto seleccionado es mayor al total de la venta, mostrar un mensaje de error
      // console.error('El monto seleccionado no puede ser mayor al total de la venta');
      this.toastService.showError('El monto seleccionado no puede ser mayor al total de la venta');
      return;
    };

    this.modalController.dismiss({
        card : this.tarjetaSeleccionada ? this.tarjetaSeleccionada : null,
        card_id : this.tarjetaSeleccionada ? this.tarjetaSeleccionada.card_id : null,
        salepayment_method: this.selectedMetodo,
        monto: this.montoSeleccionado,
        // tipoDescuento: this.selectedDescuento
    });
  };


};
