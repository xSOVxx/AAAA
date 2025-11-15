import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ModalDetalleProductoComponent } from 'src/app/pages/pantalla-inicial/modals/modal-detalle-producto/modal-detalle-producto.component';
import { EstadoService } from 'src/app/pages/pantalla-inicial/services/estado.service';
// import { EventEmitter } from 'stream';

interface Producto {
  imagen: string;
  nombre: string;
  total: string;
  type?: string;
  origen?: string;
}

@Component({
  selector: 'app-buscador',
  templateUrl: './buscador.component.html',
  styleUrls: ['./buscador.component.scss'],
})
export class BuscadorComponent  implements OnInit {

  // Inputs
  @Input() productoList: any[] = [];

  // Events
  @Output() backClicked = new EventEmitter<void>();
  @Output() itemClicked = new EventEmitter<any>();

  // Variables
  public searchText: string = '';
  public filteredResults: any[] = [];

  constructor(
    private modalController: ModalController,
    private productos: EstadoService
  ) { };

  public ngOnInit() {
    // Inicializar la lista de productos
    this.filteredResults = [...this.productoList];
  };

  public ngAfterViewInit() {
    // Esto asegura que el input tenga foco al mostrar el componente
    const input = document.querySelector('.input input') as HTMLInputElement;
    if (input) {
      input.focus();
    };
  };
  
  public onBackClick() {
    this.backClicked.emit();
  };

  public onSearchChange(event: Event) {
    const inputElement = event.target as HTMLIonInputElement;
    this.searchText = (inputElement.value as string).trim().toLowerCase();
    
    if (!this.searchText) {
      this.filteredResults = [];
      return;
    }
  
    this.filteredResults = this.productoList.filter(item => {
      const itemName = item.product_name.toLowerCase();
      const itemType = item.category_txt ? item.category_txt.toLowerCase() : '';
      return itemName.includes(this.searchText) || itemType.includes(this.searchText);
    });
  };

  public handleItemClick(item: any) {
    this.itemClicked.emit(item);
  };
   

};
