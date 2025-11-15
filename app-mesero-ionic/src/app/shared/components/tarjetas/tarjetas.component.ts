import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-tarjetas',
  templateUrl: './tarjetas.component.html',
  styleUrls: ['./tarjetas.component.scss'],
})
export class TarjetasComponent  implements OnInit {

  @Output() eventTarjeta = new EventEmitter<any>();
  // Por ahora son estaticas con id de base de datos
  public tarjetas = [
    { src: 'assets/img/tarjeta1.png', alt: 'Tarjeta 1', card_id: '1' , card_name: 'Visa'},
    { src: 'assets/img/tarjeta2.png', alt: 'Tarjeta 2', card_id: '2' , card_name: 'Mastercard'},
  ];
  public selectedIndex: number = -1;
  
  constructor() { };

  public ngOnInit() {

    // pOr defecto seleccionamos la primera tarjeta
    if (this.tarjetas.length > 0) {
      this.selectedIndex = 0;
      this.eventTarjeta.emit(this.tarjetas[0]);
    };

  };

  public seleccionarTarjeta(index: number) {
    this.selectedIndex = index;
    this.eventTarjeta.emit(this.tarjetas[index]);
  };

};
