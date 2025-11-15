import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { myUploaderFile, urlToFile } from 'src/app/global/cloudinary';
import { HTTP_RESPONSE, STATES } from 'src/app/global/constans';
import { ToastService } from 'src/app/global/services/toast.service';
import { UtilityService } from 'src/app/global/services/utility.service';
import { AdminRequest } from '../../../store/admin.request';
import { formatTwoDigits } from 'src/app/global/utils';

@Component({
  selector: 'app-modal-crear-categoria',
  templateUrl: './modal-crear-categoria.component.html',
  styleUrls: ['./modal-crear-categoria.component.scss'],
})
export class ModalCrearCategoriaComponent  implements OnInit {

    @Input() subcategoria: boolean = false;
    @Input() editando: boolean = false;
    @Input() categoria: any = null;
    @Input() category_categoryid: number = 0;



    constructor(
      private modalController:ModalController,
      private utility: UtilityService,
      private toastService : ToastService,
      private adminRequest: AdminRequest

    ) { }
  
    public ngOnInit() {
      if(!this.categoria) {
        this.categoria = {
          category_id: null,
          category_name: '',
          category_categoryid: this.subcategoria ? this.category_categoryid : 0,
          category_urlimage: '',
          category_state: STATES.ACTIVO,
        };
      };
    };

    public async tomarImagen() {
      const imageToDb = await this.utility.takePhoto();
      if (imageToDb) {
        this.categoria.category_urlimage = imageToDb.secure_url;
      };
    };
      
    public closeModal() {
      this.modalController.dismiss();
    };

    public async guardarCategoria() {

      // Validamos que el nombre no esté vacío
      if (this.categoria.category_name.trim() === '') {
        this.toastService.showError('El nombre de la categoría no puede estar vacío');
        return;
      };

      // Validamos que la imagen no esté vacía
      // if (this.categoria.category_urlimage.trim() === '') {
      //   this.toastService.showError('La imagen de la categoría no puede estar vacía');
      //   return;
      // }

      // Ahora soportamos la edición de la categoría , colocamos la lógica de creación y edición en un solo método
      const loading = await this.utility.mostrarLoading(this.editando ? 'Actualizando categoría...' : 'Creando categoría...');
      let response;
      if (this.editando) response = (await this.adminRequest.editarCategoriaRequest(this.categoria).toPromise());
      else response = (await this.adminRequest.crearCategoriaRequest(this.categoria).toPromise());

      loading.dismiss();
      if (response && response.tipo == HTTP_RESPONSE.SUCCESS) {
        this.toastService.showSuccess(`Categoría ${this.editando ? 'actualizada' : 'creada'} correctamente`);
        if(!this.editando) this.modalController.dismiss({ success: true });
        else this.modalController.dismiss({ update : true });
      }else {
        this.toastService.showError(`Error al ${this.editando ? 'actualizar' : 'crear'} la categoría, intente nuevamente`);
      };

    };

};
