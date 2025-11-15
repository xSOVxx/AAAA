import { Component, inject, OnInit, ViewChild, ViewChildren } from '@angular/core';
import { EstadoService } from 'src/app/pages/pantalla-inicial/services/estado.service';
import { ModalDetalleInformeVentaComponent } from './modal-detalle-informe-venta/modal-detalle-informe-venta.component';
import { IonInput, ModalController } from '@ionic/angular';
import { AdminComponentStore } from '../../store/admin.store';
import { filter, Subject, takeUntil, tap } from 'rxjs';
import { CoreComponentStore } from 'src/app/global/store/core.store';

@Component({
  selector: 'app-informe-ventas',
  templateUrl: './informe-ventas.component.html',
  styleUrls: ['./informe-ventas.component.scss'],
})
export class InformeVentasComponent {

  // Inyección de dependencias
  private adminComponentStore = inject(AdminComponentStore);
  private coreStore = inject(CoreComponentStore);

  // Selectores para obtener el estado de las ventas
  public ventasList$ = this.adminComponentStore.ventasList$;
  public ventasListLoading$ = this.adminComponentStore.ventasListLoading$;
  public ventasListError$ = this.adminComponentStore.ventasListError$;
  public unsubscribe$ = new Subject<void>();

  // variable para almacenar el texto de búsqueda
  public busqueda: string = '';
  public params = {
    // saleinitRange: '',
    // busqueda: this.busqueda,
    saleinit: '', 
    saleend: '',
  };
  // obtenemos el elemento buscador #buscador con viewChildren
  @ViewChild('buscador', { static: false }) buscadorInput?: IonInput;


  constructor(
    private loadingService: EstadoService,
    private modalController: ModalController
  ) {};

  public ionViewWillEnter() {

    // Colocamos fechas por defecto que son inicio del mes al dia actual para ion-datetime-button
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    this.params.saleinit = firstDayOfMonth.toISOString().split('T')[0]; // Inicio del mes
    this.params.saleend = today.toISOString().split('T')[0]; // Fin del día actual

    // Cargar la lista de ventas al entrar en la vista
    this.loadVentasList();
    // Suscribirse a la lista de ventas
    this.suscribeToVentasList();
    // Suscribirse a eventos genéricos
    this.suscribeToEventGeneric();
  };

  public ionViewWillLeave() {
    // Limpiar las suscripciones al salir de la vista
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  };

  public loadVentasList() {
    const busqueda = this.busqueda || '';
    // Método para cargar la lista de ventas, aca si pasamos la  fecha con formato YYYY-MM-DD 00:00:00
    this.adminComponentStore.obtenerVentasEffect({busqueda: busqueda.trim() , 
      saleinit: this.params.saleinit ? this.params.saleinit.split('T')[0] + ' 00:00:00' : '',
      saleend: this.params.saleend ? this.params.saleend.split('T')[0] + ' 23:59:59' : ''
    });
  };

  // suscripción al listado de ventas
  public suscribeToVentasList() {
    // Suscribirse a la lista de ventas para obtener actualizaciones
     this.ventasList$
      .pipe(
        takeUntil(this.unsubscribe$),
        tap(async (ventas) => {
          setTimeout(() => {
            if(this.buscadorInput &&  this.busqueda && this.busqueda.length > 0) {
                  this.buscadorInput?.setFocus();
            };
          }, 200);
        }),
      )
      .subscribe();
  };

  public async openModaldetalleventa(venta : any) {
    const modal = await this.modalController.create({
      component: ModalDetalleInformeVentaComponent,
      cssClass: 'w800 hauto br8',
      componentProps: {
        venta: structuredClone(venta) // Clonamos el objeto venta para evitar mutaciones
      }
    });
    await modal.present();
  };
  
  public suscribeToEventGeneric() {
    this.coreStore.event$
    .pipe(
      takeUntil(this.unsubscribe$),
      filter((event) => event && event.type === 'refresh'),
      tap(async (event) => {
        // Cargar los salones al recibir el evento de refresco
        this.loadVentasList();
      }),
    ).subscribe();
  };


};
