import { Component, inject, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { EstadoService } from 'src/app/pages/pantalla-inicial/services/estado.service';
import { ModalCrearClienteComponent } from './modal-crear-cliente/modal-crear-cliente.component';
import { AdminComponentStore } from '../../store/admin.store';
import { PARAMS, TIPO_DOCUMENTO_DNI, TIPO_DOCUMENTO_RUC } from 'src/app/global/constans';
import { ICustomer } from '../../store/admin.interface';
import { CoreComponentStore } from 'src/app/global/store/core.store';
import { filter, Subject, takeUntil, tap } from 'rxjs';

@Component({
  selector: 'app-listado-clientes',
  templateUrl: './listado-clientes.component.html',
  styleUrls: ['./listado-clientes.component.scss'],
})
export class ListadoClientesComponent  {

  public isLoading$ = this.adminComponentStore.customerListLoading$;
  public customerList$ = this.adminComponentStore.customerList$;
  public querySearchCliente = "";
  public paramsCliente = {
    page: PARAMS.TODOS,
    perPage: PARAMS.TODOS,
    customer_name: PARAMS.TODOS,
    customer_typedocument: PARAMS.TODOS
  }
  public CUSTOMER_ALL = "todos";
  public CUSTOMER_PERSONA = "Personas";
  public CUSTOMER_EMPRESAS = "Empresa";
  private coreStore = inject(CoreComponentStore);

  public typeCustomerSelected = this.CUSTOMER_ALL;
  public TIPO_DOCUMENTO_DNI = TIPO_DOCUMENTO_DNI;
  public TIPO_DOCUMENTO_RUC = TIPO_DOCUMENTO_RUC;
  public CUSTOMER_ACTIVO = PARAMS.ACTIVO;
  public CUSTOMER_INACTIVO = PARAMS.INACTIVO;
  public unsubscribe$ = new Subject<void>();

  constructor(
    private loadingService: EstadoService,
    private modalController: ModalController,
    private adminComponentStore: AdminComponentStore
  ) {
    
  }

  ionViewWillEnter() {
    this.obtenerClientes();


    this.adminComponentStore.customerCreateOrEditSuccess$.subscribe((value) => {
      if(value) {
        this.adminComponentStore.setCustomerCreateOrEditSuccess(false);
      }
    });
    this.suscribeToEventGeneric();
  }


  public async openModalnuevocliente() {
    const modal = await this.modalController.create({
      component: ModalCrearClienteComponent,
      cssClass: 'w600 hauto br8',
      componentProps: {
        customer: null
      }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if(data && data.actualizar) {
      this.obtenerClientes();
    }
  }

  public obtenerClientes(): void {
    this.paramsCliente.customer_name = this.querySearchCliente == "" ? PARAMS.TODOS : this.querySearchCliente;

    if(this.typeCustomerSelected != this.CUSTOMER_ALL) {
      if(this.typeCustomerSelected == this.CUSTOMER_PERSONA) {
        this.paramsCliente.customer_typedocument = this.TIPO_DOCUMENTO_DNI;
      }
      if(this.typeCustomerSelected == this.CUSTOMER_EMPRESAS) {
        this.paramsCliente.customer_typedocument = this.TIPO_DOCUMENTO_RUC;
      }
    } else {
      this.paramsCliente.customer_typedocument = PARAMS.TODOS;
    }
    
    this.adminComponentStore.obtenerClientesEffect(this.paramsCliente);

  }

  public async openModalEditarCliente(customer: any) {
    const modal = await this.modalController.create({
      component: ModalCrearClienteComponent,
      cssClass: 'w600 hauto br8',
      componentProps: {
        customer: structuredClone(customer)
      }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if(data && data.actualizar) {
      this.obtenerClientes();
    }
  }

  public onDeleteCliente(customer: any): void {
    customer.customer_state = PARAMS.INACTIVO;
    this.adminComponentStore.actualizarClienteEffect(customer);
  }

  public onActivarCliente(customer: any) {
    customer.customer_state = PARAMS.ACTIVO;
    this.adminComponentStore.actualizarClienteEffect(customer); 
  }

  public suscribeToEventGeneric() {
    this.coreStore.event$
    .pipe(
      takeUntil(this.unsubscribe$),
      filter((event) => event && event.type === 'refresh'),
      tap(async (event) => {
        // Cargar los salones al recibir el evento de refresco
        this.obtenerClientes();
      }),
    ).subscribe();
  };

}
