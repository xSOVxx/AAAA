import { Component, inject, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { HTTP_RESPONSE, ROLES, STATES } from 'src/app/global/constans';
import { AdminRequest } from '../../../store/admin.request';
import { UtilityService } from 'src/app/global/services/utility.service';
import { ToastService } from 'src/app/global/services/toast.service';

@Component({
  selector: 'app-nuevo-usuario',
  templateUrl: './nuevo-usuario.component.html',
  styleUrls: ['./nuevo-usuario.component.scss'],
})
export class NuevoUsuarioComponent  implements OnInit {

   // Inyecciones
   private adminRequest = inject(AdminRequest);
   private utilityService = inject(UtilityService);
   private toastService = inject(ToastService);

    @Input() public editando: boolean = false;
    @Input() public usuario: any = null;

    public ROLES = ROLES;

    constructor(
      private modalController:ModalController
    ) { };
  
    public ngOnInit() {
      if (!this.editando) {
        this.usuario = {
          user_id: null,
          user_name: '',
          user_email: '',
          user_password: '',
          user_rol: ROLES.USUARIO_ADMIN,
          user_state: STATES.ACTIVO,
        };
      };
    };
  
    public closeModal() {
      this.modalController.dismiss();
    };

    public async crearEditarUsuario() {
      // Validar que exista nombre del usuario
      if (!this.usuario.user_name || this.usuario.user_name.trim() === '') {
        this.toastService.showError('El nombre del usuario es requerido');
        return;
      };
      // Validar que exista correo del usuario
      if (!this.usuario.user_email || this.usuario.user_email.trim() === '' || !this.utilityService.isValidEmail(this.usuario.user_email)) {
        this.toastService.showError('El correo del usuario es requerido y debe ser válido');
        return;
      };
      // Validar que exista contraseña del usuario
      if (!this.usuario.user_password || this.usuario.user_password.trim() === '') {
        this.toastService.showError('La contraseña del usuario es requerida');
        return;
      };

      const loading = await this.utilityService.mostrarLoading('Cargando...');
      let response: any;
      if (this.editando)  response = await this.adminRequest.editarUsuarioRequest(this.usuario).toPromise();
      else response = await this.adminRequest.crearUsuarioRequest(this.usuario).toPromise();
      loading.dismiss();
      if(response && response.tipo == HTTP_RESPONSE.SUCCESS) {
        this.toastService.showSuccess(`Usuario ${this.editando ? 'editado' : 'creado' } correctamente`);
        this.modalController.dismiss({ usuario: response.data });
      }else{
        this.toastService.showError(`Error al ${this.editando ? 'editar' : 'guardar' } el usuario : ${response?.mensaje ?? ''}`);
      };
      
    };

}
