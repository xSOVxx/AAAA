import { Component, OnInit } from '@angular/core';
import { EstadoService } from '../../../pantalla-inicial/services/estado.service';
import { ModalController } from '@ionic/angular';
import { CoreComponentStore } from 'src/app/global/store/core.store';
import { ModalDetalleCocinaComponent } from './modal-detalle-cocina/modal-detalle-cocina.component';
import { AdminComponentStore } from '../../store/admin.store';
import { getTimeElapsedShort } from 'src/app/global/utils';
import { ESTADO_PEDIDO_COCINA } from 'src/app/global/constans';

@Component({
  selector: 'app-cocina',
  templateUrl: './cocina.component.html',
  styleUrls: ['./cocina.component.scss'],
})
export class CocinaComponent {

  public $cocina = this.adminComponentStore.cocina$;
  public intervar : any = null;

  public getTimeElapsedShort = getTimeElapsedShort;
  public ESTADO_PEDIDO_COCINA = ESTADO_PEDIDO_COCINA;

  constructor(
    private loadingService: EstadoService,
    private modalController: ModalController,
    private coreComponentStore_ :  CoreComponentStore,
    private adminComponentStore: AdminComponentStore
  ) {  };

  public ionViewWillEnter() {
     // Invokemos el metodo para obtener los datos de cocina
    this.adminComponentStore.cocinaEffect({store_id : '1'});
    // Iniciamos el intervalo para obtener los datos de cocina cada 10 segundos
    this.getCocina();
  };

  // Funcion para ir invocando los datos de cocina cada 10 segundos
  public async getCocina() {

    // Si ya hay un intervalo, lo limpiamos
    this.limpiarInterval();

    this.intervar = setInterval(() => {
      this.adminComponentStore.cocinaEffect({store_id : '1'});
    }, 10000); // 10 segundos
  };

  // Si nos vamos de la pagina, limpiamos el intervalo
  public ionViewWillLeave() {
    this.limpiarInterval();
  };

  public limpiarInterval() {
    if (this.intervar) {
      clearInterval(this.intervar);
      this.intervar = null;
    }
  };

  public async modalDetalle(mesa : any) {
    const modal = await this.modalController.create({
      component: ModalDetalleCocinaComponent,
      cssClass:'w90 br8',
      componentProps: {  
        mesa: mesa ? structuredClone(mesa) : null, // Clonamos el objeto para evitar problemas de referencia
      }
    });

    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      // Si se ha cerrado el modal y se ha indicado que se debe recargar, volvemos a obtener los datos de cocina
      this.ionViewWillEnter();
    };
  };
  
};
