import { Component, inject, Input, OnInit, ViewChild } from '@angular/core';
import { EstadoService } from './services/estado.service';
import { ActionPopoverComponent } from 'src/app/shared/components/action-popover/action-popover.component';
import { IonSelect, ModalController, PopoverController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AlertComponent } from './modals/alert/alert.component';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { PantallaInicialComponentStore } from './store/pantalla-inicial.store';
import { filter, Subject, takeUntil, tap } from 'rxjs';
import { IMesa } from './store/pantalla-inicial.interface';
import { getTimeElapsed } from 'src/app/global/utils';
import { NO, STATES } from 'src/app/global/constans';
interface Option {
  id: number;
  icon: IconProp;
  valor: string;
}
@Component({
  selector: 'app-pantalla-inicial',
  templateUrl: './pantalla-inicial.page.html',
  styleUrls: ['./pantalla-inicial.page.scss'],
})
export class PantallaInicialPage implements OnInit {

  // Inyecciones
  private pantallaInicialComponentStore = inject(PantallaInicialComponentStore);

  // Variables
  @ViewChild('selectElem', { static: false }) select!: IonSelect;

  // Variables
  unirClicked = false;
  mesaPrincipal: any = null;
  mesasSecundarias: any[] = [];
  permitirSeleccionSecundaria = false;
  isLoading: boolean = true;
  hasResults: boolean = true;
  selectedTab: string = 'Salon principal';
  mostrarDividir: boolean = false;
  searchTerm: string = '';
  mostrarChat: boolean = true;
  // chatExpandido: boolean = false;
  
  //array
  public options=[
    {id: 1, icon: ['fal', 'grid-2'] as IconProp, valor: 'Columna' },
    {id: 2, icon: ['fal', 'diagram-cells'] as IconProp, valor: 'Lista' }
  ]
  public selectedFormat = this.options[0];

  // Obsersvables
  public salonList$ = this.pantallaInicialComponentStore.salonList$;
  public salonListError$ = this.pantallaInicialComponentStore.salonListError$;
  public salonListLoading$ = this.pantallaInicialComponentStore.salonListLoading$;

  public mesaList$ = this.pantallaInicialComponentStore.mesaList$;
  public mesaListError$ = this.pantallaInicialComponentStore.mesaListError$;
  public mesaListLoading$ = this.pantallaInicialComponentStore.mesaListLoading$;

  public salonSelected$ = this.pantallaInicialComponentStore.salonSelected$;
  public unsubscribe$ = new Subject<void>();

  // Variables de la vista 
  public salonSelected: any;
  public mesaList: any = [];
  public getTimeElapsed = getTimeElapsed;

  constructor(
    public loadingService: EstadoService,
    private router : Router,
    private popoverController : PopoverController,
    private modalController: ModalController
  ) { };

  public ionViewWillEnter() {
    // cargar los observables
    this.inizializarData();
    // Cargar los salones y mesas al entrar a la vista
    this.loadSalones();
    // this.pantallaInicialComponentStore.mesasEffect({});
    // Suscribirse a los cambios en el estado de los salones
    this.suscribeSalonSelected();
    this.suscribeMesas();
  };

  public inizializarData() {
    this.unsubscribe$ = new Subject<void>();
  };

  // desuscribirse de los observables al salir de la vista
  public ionViewWillLeave() {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
    this.unsubscribe$.unsubscribe();
  };;

  public loadSalones() {
    // Cargar los salones al entrar a la vista
    this.pantallaInicialComponentStore.salonesEffect({lounge_state: STATES.ACTIVO});
  };

  // Suscribirse a los cambios en el estado de los salones
  public suscribeSalonSelected() {
    this.salonSelected$
      .pipe(
        takeUntil(this.unsubscribe$),
        filter((salonselect) => salonselect),
        tap(async (salonselect) => {
          this.salonSelected = {...salonselect};
          this.pantallaInicialComponentStore.mesasEffect({ lounge_id: this.salonSelected.lounge_id , esGestion: NO });
        }),
      )
      .subscribe();
  };

  // Suscribirle a las mesas
  public suscribeMesas() {
    this.mesaList$.pipe(
        takeUntil(this.unsubscribe$),
        filter((mesas) => mesas),
        tap(async (mesas) => {
          this.mesaList = mesas;
        }),
      )
      .subscribe();
  };

  //  Método para filtrar las mesas
  public  getFilteredMesas() {
    const mesasAux = [...this.mesaList];
    return mesasAux.filter(mesa => 
      mesa.tablee_name.toLowerCase().includes(this.searchTerm)
    );
  };

  public ngOnInit() { };

  // Método para recibir el cambio de pestaña desde app-nav-carrusel
  public onSelectSalon(salon: any) {
    // this.selectedsalon = salon;
    this.pantallaInicialComponentStore.patchState({ salonSelected: salon });
  };

  public compareOptions(o1: any, o2: any): boolean {
    return o1 && o2 ? o1.lounge_id === o2.lounge_id : o1 === o2;
  };

  // Desplegable
  public openSelect() {
    this.select.open();
  };

  public closeModal(event: any) {
    const selectedOption = event.detail.value;
    if (selectedOption) {
      this.selectedFormat = selectedOption;
    };
  };

  public ClearSearch(){
    this.onSearch('');
  };

  public onSearch(searchTerm: string) {
    this.searchTerm = searchTerm.toLowerCase().trim();
    this.hasResults = this.getFilteredMesas().length > 0 || this.searchTerm === '';
  };

  // Redirije a seleccion de pedidos de la mesa, cambia la vista segun el estado
  // 0 = libre, 1 = ocupado, 2 = precuenta
  public seleccionarMesa(mesa: IMesa) {
    // console.log('Mesa seleccionada:', mesa);
    this.router.navigate(['/pantalla-inicial/lista-mesas', mesa.tablee_id]);
  };

  // metodo para controlar las clases
  public getEstadoClase(estado: any, mesa: any): string {
    switch (estado) {
      case '1': return 'estado-libre';
      case '2': return 'estado-ocupado';
      case '2': return 'estado-precuenta';
      default: return '';
    };
  };

};
