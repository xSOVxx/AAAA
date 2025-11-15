import { Component, inject, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { EstadoService } from 'src/app/pages/pantalla-inicial/services/estado.service';
import { NuevoUsuarioComponent } from './nuevo-usuario/nuevo-usuario.component';
import { AdminComponentStore } from '../../store/admin.store';
import { HTTP_RESPONSE, STATES } from 'src/app/global/constans';
import { AdminRequest } from '../../store/admin.request';
import { UtilityService } from 'src/app/global/services/utility.service';
import { ToastService } from 'src/app/global/services/toast.service';
import { rolToString } from 'src/app/global/utils';
import { CoreComponentStore } from 'src/app/global/store/core.store';
import { filter, Subject, takeUntil, tap } from 'rxjs';

@Component({
  selector: 'app-listado-usuarios',
  templateUrl: './listado-usuarios.component.html',
  styleUrls: ['./listado-usuarios.component.scss'],
})
export class ListadoUsuariosComponent{

  // Inyecciones
  private adminComponentStore = inject(AdminComponentStore);
  private adminRequest = inject(AdminRequest);
  private utilityService = inject(UtilityService);
  private toastService = inject(ToastService);
  private coreStore = inject(CoreComponentStore);

  // Variables
  public busqueda: string = '';
  public STATES = STATES;

  // Observables
  public unsubscribe$ = new Subject<void>();
  
  public userList$ = this.adminComponentStore.userList$;
  public userListLoading$ = this.adminComponentStore.userListLoading$;
  public userListError$ = this.adminComponentStore.userListError$;

  public rolToString = rolToString;

  constructor(
    private loadingService: EstadoService,
    private modalController: ModalController,
  ) {
  };

  public ionViewWillEnter() {
    // Cargamos los usuarios al entrar a la vista
    this.obtenerUsuarios();
    // Suscribirse a eventos genéricos
    this.suscribeToEventGeneric();
  };

  public obtenerUsuarios(busqueda = '') {
    this.adminComponentStore.obtenerUsuariosEffect({busqueda: busqueda});
  };

  public async activarDesactivarUsuario(usuario: any) {
    // Cambiamos el estado del usuario
    const usuarioAux = JSON.parse(JSON.stringify(usuario));
    usuarioAux.user_state = usuarioAux.user_state === STATES.ACTIVO ? STATES.INACTIVO : STATES.ACTIVO;
    const response = await this.adminRequest.editarUsuarioRequest(usuarioAux).toPromise();
    if (response && response.tipo == HTTP_RESPONSE.SUCCESS) {
      this.toastService.showSuccess(`Usuario ${usuarioAux.user_state === STATES.ACTIVO ? 'activado' : 'desactivado'} correctamente`);
      this.obtenerUsuarios();
    } else {
      this.toastService.showError('Error al cambiar el estado del usuario');
    };
  };
    
  public async openModalnuevousuario(user: any = null) {
    const modal = await this.modalController.create({
      component: NuevoUsuarioComponent,
      cssClass: 'w600 hauto br8',
      componentProps: {
        usuario: {...user},
        editando: user ? true : false,
      }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.obtenerUsuarios();
    }
  };
  
    public suscribeToEventGeneric() {
      this.coreStore.event$
      .pipe(
        takeUntil(this.unsubscribe$),
        filter((event) => event && event.type === 'refresh'),
        tap(async (event) => {
          // Cargar los salones al recibir el evento de refresco
          this.obtenerUsuarios();
        }),
      ).subscribe();
    };

};
