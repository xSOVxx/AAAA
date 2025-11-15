import { Component, inject, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { STATES } from 'src/app/global/constans';
import { ToastService } from 'src/app/global/services/toast.service';
import { formatTwoDigits } from 'src/app/global/utils';

@Component({
  selector: 'app-modal-crear-salon',
  templateUrl: './modal-crear-salon.component.html',
  styleUrls: ['./modal-crear-salon.component.scss'],
})
export class ModalCrearSalonComponent  implements OnInit {

  toastService = inject(ToastService);

  @Input() salon?: any = null;
  @Input() editando?: boolean = false;
  public formatTwoDigits  = formatTwoDigits;

  constructor(
    private modalController:ModalController,
  ) { };

  public  ngOnInit() {
    if(!this.salon) {
      this.salon = {
        lounge_id: null,
        lounge_name: '',
        cantidad_mesas: 0,
        lounge_state: STATES.ACTIVO,
      };
    };
  };

  public closeModal() {
    this.modalController.dismiss();
  };

  // Aumentar el número de mesas
  public aumentarMesas() {
    this.salon.cantidad_mesas = this.salon.cantidad_mesas + 1;
  };

  // Disminuir el número de mesas
  public disminuirMesas() {
    if (this.salon.cantidad_mesas > 0) {
      this.salon.cantidad_mesas = this.salon.cantidad_mesas - 1;
    }
  };

  // Guardar el salón
  public guardarSalon() {

    // Validar que el salón tenga un nombre
    if (this.salon.lounge_name === '') {
      this.toastService.showError("El salón debe tener un nombre");
      return;
    };

    this.modalController.dismiss({
      salon: this.salon,
      editando: this.editando,
    });
    
  };

};
