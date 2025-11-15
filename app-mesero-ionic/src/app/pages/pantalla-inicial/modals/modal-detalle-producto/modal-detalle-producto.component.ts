import { Component, Input, OnInit } from '@angular/core';
import { ModalController, NavController } from '@ionic/angular';
import { EstadoService } from '../../services/estado.service';
import { IOrder } from 'src/app/pages/admin/store/admin.interface';
import { formatTwoDigits } from 'src/app/global/utils';

@Component({
  selector: 'app-modal-detalle-producto',
  templateUrl: './modal-detalle-producto.component.html',
  styleUrls: ['./modal-detalle-producto.component.scss'],
})
export class ModalDetalleProductoComponent  implements OnInit {

  // Variables
  @Input() pedido : IOrder = {
    orderr_amount: 0,
    orderr_note: '',
    orderr_price: 0,
    orderr_productid: '',
    orderr_productname: '',
    orderr_quantity: 1,
  };
  @Input() producto: any = null;

  public formatTwoDigits = formatTwoDigits;


  constructor(
    private modalController: ModalController,
    private estado: EstadoService,
    private navCtrl: NavController,
  ) { };

  public ngOnInit() {
    // console.log('producto', this.producto);
    // Si no hay pedido, inicializarlo con el producto actual
    if (!this.pedido || !this.pedido.orderr_productid) {
      this.pedido = {
        orderr_amount: this.producto.product_price*1,
        orderr_note: '',
        orderr_price: this.producto.product_price*1,
        orderr_productid: this.producto.product_id,
        orderr_productname: this.producto.product_name,
        orderr_quantity: 1,
        productoBusqueda : {...this.producto},
      };
    }else{
      this.producto = this.pedido.productoBusqueda;
    };
  };

  // Metods
  public increase() {
    if(this.pedido) this.pedido.orderr_quantity++;
  };

  public decrease() {
    if ( this.pedido && this.pedido.orderr_quantity > 1) {
      this.pedido.orderr_quantity --;
    };
  };

  public async closeModal() {
    await this.modalController.dismiss();
  };

  public async saveOrder() {
    const pedidoAux = structuredClone(this.pedido);
    pedidoAux.productoBusqueda = structuredClone(this.producto);
    this.modalController.dismiss({pedido : pedidoAux});
  };

};
