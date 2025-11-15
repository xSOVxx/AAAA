import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
@Component({
  selector: 'app-pinpad',
  templateUrl: './pinpad.component.html',
  styleUrls: ['./pinpad.component.scss'],
})
export class PinpadComponent  implements OnInit {


  // Para emitir el monto seleccionado
  @Output() valueChange = new EventEmitter<any>();

  @Input() monto : number = 0; // Monto inicial
  @Input() isPercentage: boolean = false;
  @Input() mostrarMontoExtra: boolean = false; 
  @Input() montoExtra: number = 0; 
  
  
  displayedAmount: string = 'S/0.00';  // Para mostrar el monto en pantalla
  amount: string = '0.00';  // Acumula el monto digitado
 
  
  constructor() {}

  public ngOnInit() {
    this.updateDisplay();
  };

  public ngOnChanges(changes: SimpleChanges) {

    if (changes['monto']) {
      // this.amount = changes['monto'].currentValue;; // Reiniciar amount según el tipo
      this.amount = this.isPercentage ? '0' : changes['monto'].currentValue.toFixed(2); // Formatear a dos decimales
      this.updateDisplay();
    };

    // Si cambia el estado de isPercentage, actualizar amount y displayedAmount
    if (changes['isPercentage']) {
      this.isPercentage = changes['isPercentage'].currentValue;
      this.amount = this.isPercentage ? '0' : '0.00'; // Reiniciar amount según el tipo
      this.updateDisplay();
    };

  };

  public onKeyPress(key: string) {
    if (this.isPercentage) {
      // Manejo especial para porcentaje
      if (key === '.' || this.amount.length >= 2) return;
      this.amount = (this.amount === '0' ? key : this.amount + key).substring(0, 3);
    } else {
      // Manejo para valores monetarios
      if (key === '.') return; // No permitir punto (ya está en el formato)
      
      // Construcción de la cantidad sin afectar decimales
      let numericValue = this.amount.replace('.', '') + key; // Quitar punto temporalmente
      numericValue = numericValue.padStart(3, '0'); // Asegurar longitud mínima
      const newAmount = numericValue.slice(0, -2) + '.' + numericValue.slice(-2); // Volver a insertar el punto
      
      this.amount = parseFloat(newAmount).toFixed(2); // Formatear correctamente
    }
    this.updateDisplay();
    this.emitValue();
  };

  public onDelete() {
    if (this.isPercentage) {
      this.amount = this.amount.slice(0, -1) || '0';
    } else {
      let numericValue = this.amount.replace('.', '').slice(0, -1).padStart(3, '0');
      this.amount = (parseFloat(numericValue.slice(0, -2) + '.' + numericValue.slice(-2)) || 0).toFixed(2);
    }
    this.updateDisplay();
  };

  public onClear() {
    this.amount = this.isPercentage ? '0' : '0.00';
    this.updateDisplay();
    this.emitValue();
  };

  public updateDisplay() {
    this.displayedAmount = this.isPercentage ? `${this.amount}%` : `S/ ${this.amount}`;
  };

  public emitValue() {
    this.valueChange.emit({
      monto: this.amount,
      isPercentage: this.isPercentage
    });
  };

};
