import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss'],
})
export class AlertComponent  implements OnInit {

  @Input() title: string = ''; 
  @Input() message: string = ''; 
  @Input() type: 'delete' | 'info' | 'warning' | 'anular' | 'ventaexi' | 'success' = 'info'; 
  @Input() confirmText: string = 'Aceptar'; 
  @Input() cancelText: string = 'Cancelar'; 
  @Input() mostrarCancelar?: boolean;
  @Input() mostrarDelete?: boolean;
  @Input() mostrarSuccess?: boolean;
  @Input() mostrarWarning?: boolean;
  @Input() mostrarMessage?: boolean;
  @Input() mostrarVentaex?: boolean;
  @Input() mostrarClose?: boolean;

  constructor(private modalController: ModalController) {}

  closeModal(valor: boolean) {
    this.modalController.dismiss(valor);
  }

  ngOnInit() {
    this.mostrarCancelar = this.mostrarCancelar ?? true;
    this.mostrarDelete = this.mostrarDelete ?? false;
    this.mostrarSuccess = this.mostrarSuccess ?? false;
    this.mostrarWarning = this.mostrarWarning ?? false;
    this.mostrarMessage = this.mostrarMessage ?? false;
    this.mostrarVentaex = this.mostrarVentaex ?? false;
    this.mostrarClose = this.mostrarClose ?? true;
  }

}
