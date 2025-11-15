import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { PARAMS, TIPO_DOCUMENTO_DNI, TIPO_DOCUMENTO_RUC } from 'src/app/global/constans';
import { AdminComponentStore } from '../../../store/admin.store';
import { ICustomer } from '../../../store/admin.interface';

@Component({
  selector: 'app-modal-crear-cliente',
  templateUrl: './modal-crear-cliente.component.html',
  styleUrls: ['./modal-crear-cliente.component.scss'],
})
export class ModalCrearClienteComponent implements OnInit {
  @Input()
  public customer!: ICustomer;
  public isLoading$ = this.adminComponentStore.customerCreateOrEdit$;

  public TIPO_DOCUMENTO_DNI = TIPO_DOCUMENTO_DNI;
  public TIPO_DOCUMENTO_RUC = TIPO_DOCUMENTO_RUC;

  constructor(
    private modalController: ModalController,
    private adminComponentStore: AdminComponentStore
  ) { }

  ngOnInit() {
    if (!this.customer || !this.customer.customer_id) {
      this.customer = {
        customer_name: "",
        customer_email: "",
        customer_phone: "",
        customer_address: "",
        customer_country: "",
        customer_typedocument: TIPO_DOCUMENTO_DNI,
        customer_numberdocument: "",
        customer_state: "",
      };
    } 


    this.adminComponentStore.customerCreateOrEditSuccess$.subscribe((value) => {
      if(value) {
        this.adminComponentStore.setCustomerCreateOrEditSuccess(false);
        this.modalController.dismiss({
          actualizar: true
        });
      }
    });

  }

  closeModal() {
    this.modalController.dismiss();
  }

  public onGuardarCambios() {
    if(!this.customer.customer_id) {
      this.onCrearCliente();
    }

    if(this.customer.customer_id && this.customer.customer_id != "") {
      this.onActualizarCliente();
    }
    
  }

  public onCrearCliente() {
    this.customer.customer_state = PARAMS.ACTIVO;
    this.adminComponentStore.crearClienteEffect(this.customer); 
  }

  public onActualizarCliente() {
    this.customer.customer_state = PARAMS.ACTIVO;
    this.adminComponentStore.actualizarClienteEffect(this.customer); 
  }

}
