import { Component, inject, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { AdminRequest } from '../../../store/admin.request';
import { HTTP_RESPONSE, STATES } from 'src/app/global/constans';
import { UtilityService } from 'src/app/global/services/utility.service';
import { ToastService } from 'src/app/global/services/toast.service';

@Component({
  selector: 'app-modal-crear-productos',
  templateUrl: './modal-crear-productos.component.html',
  styleUrls: ['./modal-crear-productos.component.scss'],
})
export class ModalCrearProductosComponent  implements OnInit {

    @Input() public editando: boolean = false;
    @Input() public producto: any = null;
    @Input() public category_id: string = '0';

    // Inyecciones
    private adminRequest = inject(AdminRequest);
    private utilityService = inject(UtilityService);
    private toastService = inject(ToastService);

    constructor(
      private modalController:ModalController,
    ) { }
  
    public ngOnInit() {

      if (!this.editando) {
        this.producto = {
          product_id: 0,
          product_name: '',
          product_price: 0,
          product_description: '',
          product_urlimage: '',
          product_state: STATES.ACTIVO,
          product_stock: 0,
          category_id: this.category_id,
        };
      }else{
        this.producto.product_needpreparation = (this.producto.product_needpreparation == true ||  this.producto.product_needpreparation == '1') ? true : false;
      }

    };

     public async tomarImagen() {
      const imageToDb = await this.utilityService.takePhoto();
      if (imageToDb) {
        this.producto.product_urlimage = imageToDb.secure_url;
      };
    };
      
  
    public closeModal() {
      this.modalController.dismiss();
    };

    public async crearEditarProducto() {

      // Validar que exista nombre del producto
      if (!this.producto.product_name || this.producto.product_name.trim() === '') {
        this.toastService.showError('El nombre del producto es obligatorio.');
        return;
      };

      // Validar que exista precio del producto
      if (this.producto.product_price <= 0) {
        this.toastService.showError('El precio del producto debe ser mayor a 0.');
        return;
      };
      // Validar que exista stock del producto
      if (this.producto.product_stock < 0) {
        this.toastService.showError('El stock del producto no puede ser negativo.');
        return;
      };

      // Validar que exista imagen del producto
      // if (!this.producto.product_image || this.producto.product_image.trim() === '') {
      //   this.toastService.showError('La imagen del producto es obligatoria.');
      //   return;
      // };

      const payload = {...this.producto};
      payload.product_needpreparation = (payload.product_needpreparation == true || payload.product_needpreparation == '1') ? '1' : '0';

      // Agregamos el producto a la base de datos
      const loading = await this.utilityService.mostrarLoading(` ${this.editando ? 'editando' : 'creando'} el producto...`);
      let response: any = null;

      if(!this.editando) response = (await this.adminRequest.crearProductoRequest(payload).toPromise());
      else response = (await this.adminRequest.editarProductoRequest(payload).toPromise());

      loading.dismiss();
      if (response &&response.tipo == HTTP_RESPONSE.SUCCESS) {
        this.toastService.showSuccess(`Producto ${this.editando ? 'editado' : 'creado'} correctamente.`);
        this.modalController.dismiss({ success: true });
      } else{
        this.toastService.showError(`Error al ${this.editando ? 'editar' : 'crear'} el producto: ${response.mensaje || 'Error desconocido.'}`);
      };
      
    };

};
