import { Component, EventEmitter, inject, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ActionPopoverComponent } from '../action-popover/action-popover.component';
import { IonMenu, ModalController, PopoverController } from '@ionic/angular';
import { Router } from '@angular/router';
import { EstadoService } from 'src/app/pages/pantalla-inicial/services/estado.service';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { CoreComponentStore } from 'src/app/global/store/core.store';
import { AuthStorageService } from 'src/app/global/services/auth-storage.service';
import { ICoreLogout } from 'src/app/global/store/core.interface';
import { ROLES } from 'src/app/global/constans';
import { rolToString } from 'src/app/global/utils';
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent  implements OnInit {
// Variables
  @ViewChild(IonMenu) menu!: IonMenu;
  @Output() searchEvent = new EventEmitter<string>();
  @Output() clearSearch = new EventEmitter<void>(); 
  @Output() refreshEvent = new EventEmitter<void>(); 
  @Input() ispantallacocina = false;
  @Input() ispantallainicial = false;

  @ViewChild('popover') popover!: HTMLIonPopoverElement;

  isOpen = false;

  presentPopover(e: Event) {
    this.popover.event = e;
    this.isOpen = true;
  }
  
  /** Store para manejar estado y acciones del core (sesión) */
  coreComponentStore = inject(CoreComponentStore);

  authStorageService = inject(AuthStorageService);
  
  public busqueda = false;
  public searchTerm: string = '';
  public usuarioLogeado = this.coreStore.userAuthenticated;
  public rolToString = rolToString;
  public ROLES = ROLES;

  public format=[
    {id:1, icon: ['fas', 'right-to-bracket'], valor: 'Cerrar sesión'}
  ]

  constructor(
    private estadoService :EstadoService,
    private router : Router,
    private coreStore: CoreComponentStore
  ) { }

  public ngOnInit() {
    this.usuarioLogeado = this.coreStore.userAuthenticated;

  };

// Metods
  onInputChange(event: any) {
    const value = event.target.value;
    this.searchEvent.emit(value);
  }
  
  public activarCarga() {
    // this.estadoService.showLoading();
    // this.estadoService.ocultarChat()
    // this.refreshEvent.emit();
    this.coreStore.setEvent({
      type: 'refresh',
    });
    
  };

  public unirM() {
    this.menu.close();
    this.estadoService.setMostrarDividir(true);
    this.router.navigate(['/pantalla-inicial']);
  }

  public registrarInci(){
    this.menu.close();
    this.router.navigate(['pantalla-inicial/registrar-incidencia']);
  }

  togglebusqueda(){
   this.busqueda= !this.busqueda;
   if (!this.busqueda) {
    this.searchTerm = '';
    this.clearSearch.emit();
   }
  }

  closeMenu(data?: any) {
    this.menu.close();
    this.router.navigate([data]);
  }
  isActive(route: string): boolean {
    return this.router.isActive(route, true);
  }
  
  public async cerrarSesion(){
   const session = await this.authStorageService.getDataSession();
        const params: ICoreLogout = {
            token: session?.token,
        };
        this.coreComponentStore.logoutEffect(params);
  };

  public async cerrarSidebar() {
    this.menu.close();
    this.isOpen = false;
    if (this.popover) {
      await this.popover.dismiss();
    }
  };
  


};