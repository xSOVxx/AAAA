import { Component, inject, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { EstadoService } from 'src/app/pages/pantalla-inicial/services/estado.service';
import { ModalCrearSalonComponent } from './modal-crear-salon/modal-crear-salon.component';
import { PantallaInicialComponentStore } from 'src/app/pages/pantalla-inicial/store/pantalla-inicial.store';
import { formatTwoDigits } from 'src/app/global/utils';
import { SI, STATES } from 'src/app/global/constans';
import { filter, Subject, takeUntil, tap } from 'rxjs';
import { AdminComponentStore } from '../../store/admin.store';
import { ToastService } from 'src/app/global/services/toast.service';
import { CoreComponentStore } from 'src/app/global/store/core.store';

@Component({
  selector: 'app-salones-mesas',
  templateUrl: './salones-mesas.component.html',
  styleUrls: ['./salones-mesas.component.scss'],
})
export class SalonesMesasComponent {

  // Inyecciones
  private adminComponentStore = inject(AdminComponentStore);
  private pantallaInicialComponentStore = inject(PantallaInicialComponentStore);
  private toastService = inject(ToastService);
  private coreStore = inject(CoreComponentStore);

  // Observables
  public salonList$ = this.pantallaInicialComponentStore.salonList$;
  public salonListLoading$ = this.pantallaInicialComponentStore.salonListLoading$;
  public salonListError$ = this.pantallaInicialComponentStore.salonListError$;

  public mesaList$ = this.pantallaInicialComponentStore.mesaList$;
  public mesaListLoading$ = this.pantallaInicialComponentStore.mesaListLoading$;
  public mesaListError$ = this.pantallaInicialComponentStore.mesaListError$;

  public lounge$ = this.adminComponentStore.lounge$;
  public loungeLoading$ = this.adminComponentStore.loungeLoading$

  public unsubscribe$ = new Subject<void>();

  // Utilidades
  public formatTwoDigits  = formatTwoDigits;
  public estados = STATES;

  // Variables
  public salonSelected: any = null;
  public busquedaSalon: string = '';

  constructor(
    private loadingService: EstadoService,
    private modalController: ModalController,
  ) {
  };

  public ionViewWillEnter() {
    // Cargar los salones al entrar a la vista
    this.cargarSalones();
    // Suscribirse a los salones
    this.suscribeToSalones();
    // Suscribirse a las mesas
    this.suscribeToMesas();
    // Suscribirse a la creación o actualización de salones
    this.suscribeToAddOrUpdateSalon();
    // Suscribirse a eventos genéricos
    this.suscribeToEventGeneric();
  };

  public ionViewWillLeave() {
    // Limpiar las suscripciones al salir de la vista
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  };

  public cargarSalones(busqueda: string = '') {
    this.pantallaInicialComponentStore.salonesEffect({lounge_name : busqueda});
  };
  public cargarMesarBySalon(salon: any){
    // Cargar las mesas por salón
    this.pantallaInicialComponentStore.mesasEffect({lounge_id : salon.lounge_id, esGestion: SI});
  };

  public suscribeToSalones(){
      // Suscribirse a los salones
      this.salonList$
      .pipe(
        takeUntil(this.unsubscribe$),
        // filter((salones) => salones  && salones.length > 0),
        tap(async (salones) => {

          if (!salones || salones.length === 0) {
            this.salonSelected = null;
            return;
          };
          
          this.salonSelected = {...salones[0]};
          this.cargarMesarBySalon(this.salonSelected);

          
        }),
      )
      .subscribe();
  };

  public suscribeToMesas(){
    // Suscribirse a las mesas
    this.pantallaInicialComponentStore.mesaList$
    .pipe(
      takeUntil(this.unsubscribe$),
      filter((mesas) => mesas  && mesas.length > 0),
      tap(async (mesas) => {
        // this.salonSelected = {...this.salonSelected, mesas: [...mesas]};
        console.log('Mesas: ', mesas);
      }),
    )
    .subscribe();
  };

  public suscribeToAddOrUpdateSalon(){
    this.adminComponentStore.lounge$
    .pipe(
      takeUntil(this.unsubscribe$),
      filter((salon) => salon !== null),
      tap(async (salon) => {
        this.cargarSalones();
      }),
    )
    .subscribe();
  };

  public suscribeToEventGeneric() {
    this.coreStore.event$
    .pipe(
      takeUntil(this.unsubscribe$),
      filter((event) => event && event.type === 'refresh'),
      tap(async (event) => {
        // Cargar los salones al recibir el evento de refresco
        this.cargarSalones();
      }),
    ).subscribe();
  };

  public selectSalon(salon: any){
    // Seleccionar el salón
    this.salonSelected = {...salon};
    // Cargar las mesas por salón
    this.cargarMesarBySalon(this.salonSelected);
  };

  // Activar o desactivar salón
  public activarDesactivarSalon(salon: any) {
    // Cambiar el estado del salón
    salon.lounge_state = salon.lounge_state === STATES.ACTIVO ? STATES.INACTIVO : STATES.ACTIVO;
    // Actualizar el salón
    this.adminComponentStore.editarSalonEffect(salon);
  };

  public actualizarmesa(mesa : any){

    // Validamos que el nombre de la mesa no esté vacío
    if (mesa.table_name === '') {
      this.toastService.showError('El nombre de la mesa no puede estar vacío');
      return;
    };
    // Actualizar la mesa
    this.adminComponentStore.actualizarMesaEffect(mesa);
    mesa.edit = false;
  };

  //  Abrir modal para crear o editar salón
  public async openModalcrearsalon(salon: any = null) {

      const modal = await this.modalController.create({
        component: ModalCrearSalonComponent,
        cssClass: 'w600 hauto br8',
        componentProps: {
          salon: salon,
          editando: salon ? true : false,
        },
      });
      await modal.present();
      const { data } = await modal.onWillDismiss();

      if (data) {
        if (data.editando) {
          this.adminComponentStore.editarSalonEffect(data.salon);
        } else {
          this.adminComponentStore.crearSalonEffect(data.salon);
        };
      }

  };


};
