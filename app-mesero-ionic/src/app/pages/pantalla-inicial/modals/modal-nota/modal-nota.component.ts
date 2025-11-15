import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-modal-nota',
  templateUrl: './modal-nota.component.html',
  styleUrls: ['./modal-nota.component.scss'],
})
export class ModalNotaComponent  implements OnInit {

  @Input() producto: any = null; // Producto al que se le agregará la nota
  @Input() nota: string = ''; // Nota inicial, si existe

  // Arrays
  public notasRapidas = [
    { description: 'Sin cebolla', estado: '0' },
    { description: 'Extra queso', estado: '0' },
    { description: 'Picante', estado: '0' },
    { description: 'Sin mayonesa', estado: '0' },
    { description: 'Doble carne', estado: '0' }
  ];
  
  constructor(
    private modalController: ModalController
  ) { };

  public ngOnInit() {};
  
  // Metods
  public seleccionarNota(notaItem: any): void {
    // Solo concatenar la descripción de la nota seleccionada
    this.nota += (this.nota ? ', ' : '') + notaItem.description;
  };

  public closeModal( guardar: boolean) {
    if (guardar){
      this.modalController.dismiss(this.nota);
    }else{
      this.modalController.dismiss();
    };
  };

};
