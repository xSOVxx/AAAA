import { Component, inject, Input, OnInit } from '@angular/core';
import { ModalController, PopoverController } from '@ionic/angular';
import { ActionPopoverComponent } from 'src/app/shared/components/action-popover/action-popover.component';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { AlertComponent } from '../alert/alert.component';
import { EstadoService } from '../../services/estado.service';
import { AdminRequest } from 'src/app/pages/admin/store/admin.request';
import { HTTP_RESPONSE, TIPO_DOCUMENTO_DNI, TIPO_DOCUMENTO_RUC } from 'src/app/global/constans';
import { ICustomer } from 'src/app/pages/admin/store/admin.interface';
import { ToastService } from 'src/app/global/services/toast.service';

@Component({
  selector: 'app-modal-registrar-cliennte',
  templateUrl: './modal-registrar-cliennte.component.html',
  styleUrls: ['./modal-registrar-cliennte.component.scss'],
})
export class ModalRegistrarCliennteComponent implements OnInit {

  // Input
  @Input() public customer!: ICustomer;
  @Input() public typeCustomer: typeof TIPO_DOCUMENTO_DNI | typeof TIPO_DOCUMENTO_RUC = TIPO_DOCUMENTO_RUC;

  // Inyecciones
  private adminRequests = inject(AdminRequest);
  private toastStore = inject(ToastService);
  
  // Variables
  public TIPO_DOCUMENTO_DNI = TIPO_DOCUMENTO_DNI;
  public TIPO_DOCUMENTO_RUC = TIPO_DOCUMENTO_RUC;
  public selectedItem: string = 'DNI';
  public clienteasignado: string = '';

  public items = [
    {valor: 'DNI'},
    {valor: 'RUC'},
    // {valor: 'NIT'},
    // {valor: 'RUT'},
  ];
  
  constructor(
    private modalController : ModalController,
    private popoverController : PopoverController,
    private estado: EstadoService
  ) { }

  public ngOnInit() {

    // Inicializar el tipo de documento seleccionado
    this.selectedItem = this.typeCustomer === TIPO_DOCUMENTO_DNI ? 'DNI' : 'RUC';
    // filtramos los items para que coincidan con el tipo de documento por ahora
    this.items = this.items.filter(item => item.valor === this.selectedItem);

     if (!this.customer || !this.customer.customer_id) {
      this.customer = {
        customer_name: "",
        customer_email: "",
        customer_phone: "",
        customer_address: "",
        customer_country: "",
        customer_typedocument: this.typeCustomer,
        customer_numberdocument: "",
        customer_state: "",
      };
    };

  };

  // Metods
  public closeModal(){
    this.modalController.dismiss();
  };

  public selectItem(event: any) {
    this.selectedItem = event.detail?.value;
  };

  // Modals
  public async registroexitoso() {

    // Validamos que tenga nombre
    if (!this.customer.customer_name) {
      this.toastStore.showError('El nombre del cliente es obligatorio.');
      return;
    };

    // Validamos que tenga un número de documento
    if (!this.customer.customer_numberdocument) {
      this.toastStore.showError('El número de documento del cliente es obligatorio.');
      return;
    };

    // Validamos que tenga un número de teléfono
    if (!this.customer.customer_phone) {
      this.toastStore.showError('El número de teléfono del cliente es obligatorio.');
      return;
    };

    // Validamos que tenga un correo electrónico
    if (!this.customer.customer_email) {
      this.toastStore.showError('El correo electrónico del cliente es obligatorio.');
      return;
    };

    const clienteAux = {...this.customer};
    const responseCliente = await this.adminRequests.crearClienteRequest(clienteAux).toPromise();
    if (!responseCliente || responseCliente.tipo == HTTP_RESPONSE.ERROR) {
      this.toastStore.showError(responseCliente?.mensajes ?? 'Error al registrar el cliente.');
      return;
    };
    
    // this.closeModal();
    const modal = await this.modalController.create({
      component: AlertComponent,
      cssClass: 'w300 hauto br8 title-modal',
      componentProps: {
        title:'¡Cliente registrado con éxito!',
        message:'Visualiza tu cliente en la lista de clientes',
        confirmText:'Continuar',
        type:'success', 
        mostrarCancelar: false,
        mostrarSuccess: true,
        mostrarMessage: true,
        mostrarVentaex: false,
        mostrarClose: false,
      },
      backdropDismiss: false,
      keyboardClose: false,
    });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data === true) {
      this.modalController.dismiss(true);
    };

  };

};
