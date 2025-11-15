import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ModalRegistrarCliennteComponent } from '../modal-registrar-cliennte/modal-registrar-cliennte.component';
import { EstadoService } from '../../services/estado.service';
import { AdminComponentStore } from 'src/app/pages/admin/store/admin.store';
import { PARAMS, TIPO_DOCUMENTO_DNI, TIPO_DOCUMENTO_RUC } from 'src/app/global/constans';

@Component({
  selector: 'app-modal-asignar-cliennte',
  templateUrl: './modal-asignar-cliennte.component.html',
  styleUrls: ['./modal-asignar-cliennte.component.scss'],
})
export class ModalAsignarCliennteComponent  implements OnInit {

  // Variables
  public cargaInicial = true;
  public personaOempresa: string = 'persona';
    
  // Arrays
  public ListadoClientes=[
      {name: 'Juan Perez', documento: 'DNI', numdocu:'74853171'},
      {name: 'Maria Perez', documento: 'RUC', numdocu:'20748531713'},
      {name: 'Carlos Sanchez', documento: 'C.E.', numdocu:'7485317155'},
      {name: 'Ana Lopez', documento: 'PPT.', numdocu:'12314512431'},
      {name: 'Luis Ramirez', documento: 'RUC', numdocu:'20748531713'}
  ];

  public ListadoClientesFiltrados = [...this.ListadoClientes];

  public paramsCliente = {
    page: PARAMS.TODOS,
    perPage: PARAMS.TODOS,
    customer_name: PARAMS.TODOS,
    customer_typedocument: PARAMS.TODOS,
    customer_state: PARAMS.ACTIVO
  };
  public querySearchCliente = "";
  public typeCustomerSelected = TIPO_DOCUMENTO_DNI;
  public TIPO_DOCUMENTO_DNI = TIPO_DOCUMENTO_DNI;
  public TIPO_DOCUMENTO_RUC = TIPO_DOCUMENTO_RUC;
  public CUSTOMER_ACTIVO = PARAMS.ACTIVO;
  public CUSTOMER_INACTIVO = PARAMS.INACTIVO;

  public isLoading$ = this.adminComponentStore.customerListLoading$;
  public customerList$ = this.adminComponentStore.customerList$;

  constructor(
    private modalController : ModalController,
    private estado: EstadoService,
    private adminComponentStore: AdminComponentStore
  ) { }

  public ngOnInit() {
    // Inicializar el tipo de documento seleccionado
    this.obtenerClientes();
  };

  public obtenerClientes(): void {
    this.paramsCliente.customer_name = this.querySearchCliente == "" ? PARAMS.TODOS : this.querySearchCliente;
    if(this.typeCustomerSelected == TIPO_DOCUMENTO_DNI) {
      this.paramsCliente.customer_typedocument = this.TIPO_DOCUMENTO_DNI;
    };
    if(this.typeCustomerSelected == TIPO_DOCUMENTO_RUC) {
      this.paramsCliente.customer_typedocument = this.TIPO_DOCUMENTO_RUC;
    };
    this.adminComponentStore.obtenerClientesEffect(this.paramsCliente);
  };
  
  public seleccionar(opcion: string) {
    this.typeCustomerSelected = opcion;
    this.obtenerClientes();
  };

  public seleccionarcliente(client : any){
    const customer = {...client};
    this.modalController.dismiss({
      cliente: customer
    });
  };

  // Modals
  public async modalregistrarcliente() {
    // this.modalController.dismiss();
    const modal = await this.modalController.create({
      component: ModalRegistrarCliennteComponent,
      initialBreakpoint: 1,
      breakpoints: [0, 1],
      cssClass: 'bt-10 modalamedias',
      componentProps: {
        typeCustomer: this.typeCustomerSelected // Pasar el tipo de cliente seleccionado al modal
      }
    });

    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data && data === true) {
      this.obtenerClientes(); // Actualizar la lista de clientes
    };
  
  };

};
