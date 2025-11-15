import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-detalle-informe-venta',
  templateUrl: './modal-detalle-informe-venta.component.html',
  styleUrls: ['./modal-detalle-informe-venta.component.scss'],
})
export class ModalDetalleInformeVentaComponent  implements OnInit {

  @Input() venta: any; // Recibimos el objeto venta desde el componente padre

  constructor(
    private modalController:ModalController
  ) { };

  public ngOnInit() {};
  
  public closeModal() {
    this.modalController.dismiss();
  };

  public getTotalPagado(): number {
    // Calcula el total de lo pagado en la venta
    return this.venta.pagos.reduce((total: number, pago: any) => {
      return total + pago.salepayment_amount*1;
    }, 0);
  };

};
