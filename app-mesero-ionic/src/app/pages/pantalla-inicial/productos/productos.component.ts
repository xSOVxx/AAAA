import {
  Component,
  OnInit,
  ViewChild,
  EventEmitter,
  Output,
  inject,
  Input,
} from '@angular/core';
import { IonSelect, ModalController, PopoverController } from '@ionic/angular';
import { ModalDetalleProductoComponent } from '../modals/modal-detalle-producto/modal-detalle-producto.component';
import { ActionPopoverComponent } from 'src/app/shared/components/action-popover/action-popover.component';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { EstadoService } from '../services/estado.service';
import { PantallaInicialComponentStore } from '../store/pantalla-inicial.store';
import { filter, Subject, takeUntil, tap } from 'rxjs';
import { ICategory } from '../../admin/store/admin.interface';
import { formatTwoDigits } from 'src/app/global/utils';

interface Option {
  id: number;
  icon: IconProp;
  valor: string;
}
interface Producto {
  imagen: string;
  nombre: string;
  total: string;
  type?: string; // Opcional para búsquedas
}

interface Subcategoria {
  imagen: string;
  nombre: string;
  producto?: Producto[];
}

interface Categoria {
  imagen: string;
  nombre: string;
  subcategorias?: Subcategoria[];
  producto?: Producto[];
}
@Component({
  selector: 'app-productos',
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.scss'],
})
export class ProductosComponent {

  // Outputs
  @Output() searchClicked = new EventEmitter<void>();
  @Output() selectPedido = new EventEmitter<any>();
  
  
  // Inyecciones
  private pantallaInicialComponentStore = inject(PantallaInicialComponentStore);

  @ViewChild('selectElem', { static: false }) select!: IonSelect;
  // @Output() searchClicked = new EventEmitter<void>();

  // Variables
  selectedItem: string = 'Categoría';
  selectedCategory: any | null = null;
  searchText: string = '';
  hasResults: boolean = true;
  selectedProducts: any[] = [];
  selectedSub: any = 'Hamburguesa';

  //array

  public options = [
    { id: 1, icon: ['fal', 'grid-2'] as IconProp, valor: 'Columna' },
    { id: 2, icon: ['fal', 'diagram-cells'] as IconProp, valor: 'Lista' },
  ];
  public selectedFormat = this.options[0];
  // // Arays
  public items = [
    { valor: 'Categoría' },
    // {valor: 'Menú'},
    // {valor: 'Combos'},
    // { valor: 'Favoritos' },
  ];

  // Variables 
  @Input() carta: any[] = [];
  @Input() categorias: ICategory[] = [];
  @Input() productos: any[] = [];

  // Funciones
  public formatTwoDigits = formatTwoDigits;

  
  constructor(
    public modalController: ModalController,
    private estado: EstadoService
  ) {};

  public ngOnInit() {
    // Cargar las categorías al iniciar el componente
    console.log('carta:', this.carta);
  };

  // Seleccionar categoría
  public selectCategory(category: ICategory): void {
    this.selectedCategory = structuredClone(category); // Clonar el objeto para evitar referencias directas
    this.selectedSub = null;
    this.selectedProducts = [];
  };

  // Seleccionar subcategoría
  public selectSub(subcategoria: ICategory): void {
    this.selectedSub = structuredClone(subcategoria); // Clonar el objeto para evitar referencias directas
    this.selectedProducts = structuredClone(subcategoria.products || []); // Clonar productos de la subcategoría
  };

  // buscador
  showSearchComponent() {
    this.searchClicked.emit();
  }
  // Metods
  selectItem(event: any) {
    this.selectedItem = event.detail?.value;
    this.selectedCategory = null;
  }

  
  // desplegable
  openSelect() {
    this.select.open();
  }
  closeModal(event: any) {
    const selectedOption = event.detail.value;
    if (selectedOption) {
      this.selectedFormat = selectedOption;
    }
  }
  compareOptions(o1: Option, o2: Option): boolean {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  }

  // MODAL
  public async modalProductos(producto: any) {

    const modal = await this.modalController.create({
      component: ModalDetalleProductoComponent,
      cssClass: 'bt-10 modalamedias',
      initialBreakpoint: 1,
      breakpoints: [0, 1],
      componentProps: { 
        pedido : null,
        origen: 'productos',
        producto: structuredClone(producto), // Clonar el objeto para evitar referencias directas
        selectedCategory: this.selectedCategory,
       },
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data && data.pedido) {
      const pedido = structuredClone(data.pedido);
      this.selectPedido.emit(pedido);
    }
  };

};

