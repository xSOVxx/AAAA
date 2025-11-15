import { Component, inject, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { AdminRequest } from '../../../store/admin.request';
import { formatTwoDigits, getTimeElapsedShort } from 'src/app/global/utils';
import { ESTADO_PEDIDO_COCINA, HTTP_RESPONSE } from 'src/app/global/constans';
import { ToastService } from 'src/app/global/services/toast.service';
import { UtilityService } from 'src/app/global/services/utility.service';

@Component({
  selector: 'app-modal-detalle-cocina',
  templateUrl: './modal-detalle-cocina.component.html',
  styleUrls: ['./modal-detalle-cocina.component.scss'],
})
export class ModalDetalleCocinaComponent  implements OnInit {

  // Inyecciones
  private modalController = inject(ModalController);
  private adminRequest = inject(AdminRequest);
  private toastService = inject(ToastService);
  private utilityService = inject(UtilityService);
  // Inputs
  @Input() public mesa: any = null;

  // Propiedades
  public cocina: any = null;
  public ESTADO_PEDIDO_COCINA = ESTADO_PEDIDO_COCINA;

  // funciones
  public formatTwoDigits = formatTwoDigits;
  public getTimeElapsedShort = getTimeElapsedShort;

  constructor() { };

  public ngOnInit() {
    console.log('ModalDetalleCocinaComponent - ngOnInit', this.mesa);
  };

  public despacharAgotarPedido(pedido: any, estado: string) {
    pedido.orderr_statecuisine = estado;
  };

  public async despacharAgotarTodosPedidos(estado: string) {

    const payload = {
      tablee_id: this.mesa.tablee_id,
      accion: estado,
    };
    const loading = await this.utilityService.mostrarLoading('Procesando...');
    const response = await this.adminRequest.despacharAgotarTodosRequest(payload).toPromise();
    loading.dismiss();
    if (response && response.tipo == HTTP_RESPONSE.ERROR) {
      this.toastService.showError(response?.mensajes ?? 'Error al procesar la solicitud');
      return;
    };

    if (response && response.tipo == HTTP_RESPONSE.SUCCESS) {
      this.toastService.showSuccess(response?.mensajes ?? 'Pedidos actualizados correctamente');
      this.closeModal(true);
      return;
    };
  
  };

  public async despacharAgotarPedidos(){
    const pedidos = this.mesa.pedidos.filter((pedido: any) => pedido.orderr_statecuisine != ESTADO_PEDIDO_COCINA.PEDIDO_PENDIENTE);
    if (pedidos.length == 0) {
      this.toastService.showError('No hay pedidos para procesar');
      return;
    };
    const payload = {
        pedidoList: pedidos,
    };

    const loading = await this.utilityService.mostrarLoading('Procesando...');
    const response = await this.adminRequest.despacharAgotarPedidoRequest(payload).toPromise();
    loading.dismiss();
    if (response && response.tipo == HTTP_RESPONSE.ERROR) {
      this.toastService.showError(response?.mensajes ?? 'Error al procesar la solicitud');
      return;
    };
    if (response && response.tipo == HTTP_RESPONSE.SUCCESS) {
      this.toastService.showSuccess(response?.mensajes ?? 'Pedidos actualizados correctamente');
      this.closeModal(true);
      return;
    };


  };

  public closeModal(value: any = null) {
    this.modalController.dismiss(value);
  };
};
