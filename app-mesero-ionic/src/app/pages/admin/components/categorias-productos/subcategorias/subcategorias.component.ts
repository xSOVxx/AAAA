import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { EstadoService } from 'src/app/pages/pantalla-inicial/services/estado.service';
import { ModalCrearProductosComponent } from '../modal-crear-productos/modal-crear-productos.component';
import { ModalCrearCategoriaComponent } from '../modal-crear-categoria/modal-crear-categoria.component';
import { AdminComponentStore } from '../../../store/admin.store';
import { PantallaInicialComponentStore } from 'src/app/pages/pantalla-inicial/store/pantalla-inicial.store';
import { ToastService } from 'src/app/global/services/toast.service';
import { formatTwoDigits } from 'src/app/global/utils';
import { AdminRequest } from '../../../store/admin.request';
import { SI, STATES } from 'src/app/global/constans';
import { Location } from '@angular/common';
import { CoreComponentStore } from 'src/app/global/store/core.store';
import { filter, Subject, takeUntil, tap } from 'rxjs';

@Component({
  selector: 'app-subcategorias',
  templateUrl: './subcategorias.component.html',
  styleUrls: ['./subcategorias.component.scss'],
})
export class SubcategoriasComponent  {

    // Inyecciones
    private adminComponentStore = inject(AdminComponentStore);
    private pantallaInicialComponentStore = inject(PantallaInicialComponentStore);
    private toastService = inject(ToastService);
    private adminRequest = inject(AdminRequest);
    private coreStore = inject(CoreComponentStore);
  
    // Observables
    public unsubscribe$ = new Subject<void>();
  
    public categoriaList$ = this.adminComponentStore.categoriaList$;
    public categoriaListLoading$ = this.adminComponentStore.categoriaListLoading$;
    public categoriaListError$ = this.adminComponentStore.categoriaListError$;

    public productoList$ = this.adminComponentStore.productoList$;
    public productoListLoading$ = this.adminComponentStore.productoListLoading$;
    public productoListError$ = this.adminComponentStore.productoListError$;

    public formatTwoDigits = formatTwoDigits;
    isLoading: boolean = false;
    public STATES = STATES;

    public category_idFromRoute: string = '0';
    public subcategoria_idFromRoute: string = '0';
    public category_nameFromRoute: string = '';
    public subcategoria_nameFromRoute: string = '';

    public busquedaCategoria: string = '';
    public busquedaProducto: string = '';

    public categoriaActual: any = null;
  
    constructor(
      private loadingService: EstadoService,
      private modalController: ModalController,
      private router: Router,
      private activatedRoute: ActivatedRoute,
      private location: Location
    ) {
    };

    public async ionViewWillEnter() {

      this.category_idFromRoute = (this.activatedRoute.snapshot.paramMap.get('category_id') || '0');
      this.subcategoria_idFromRoute = (this.activatedRoute.snapshot.paramMap.get('subcategoria_id') || '0');
      this.category_nameFromRoute = (this.activatedRoute.snapshot.paramMap.get('category_name') || '');
      this.subcategoria_nameFromRoute = (this.activatedRoute.snapshot.paramMap.get('subcategoria_name') || '');

      // Cargar categorias
      this.cargarCategorias();
      // Cargar productos
      this.cargarProductos();
      // Obtener la categoria actual
      await this.obtenerCategoriaActual();
      // Suscribirse a eventos genéricos
      this.suscribeToEventGeneric();
      
    };

    public async obtenerCategoriaActual() {
      if (this.subcategoria_idFromRoute == '0') {
        this.categoriaActual = (await this.adminRequest.obtenerCategoriaPorIdRequest(this.category_idFromRoute).toPromise())?.data ?? null;
      } else {
        this.categoriaActual = (await this.adminRequest.obtenerCategoriaPorIdRequest(this.subcategoria_idFromRoute).toPromise())?.data ?? null;
      };
    };

    public cargarCategorias(busqueda: string = '') {
      const categoryFilter = this.subcategoria_idFromRoute == '0' ? this.category_idFromRoute : this.subcategoria_idFromRoute;
      this.adminComponentStore.obtenerCategoriasEffect({category_name : busqueda , category_categoryid: categoryFilter, isGestion: SI});
    };

    public cargarProductos(busqueda: string = '') {
      const categoryFilter = this.subcategoria_idFromRoute == '0' ? this.category_idFromRoute : this.subcategoria_idFromRoute;
      this.adminComponentStore.obtenerProductosEffect({product_name : busqueda , product_categoryid: categoryFilter});
    };

    public async inactivarActivarProducto(producto: any) {
      const productoAux = JSON.parse(JSON.stringify(producto));
      productoAux.product_state = producto.product_state === STATES.ACTIVO ? STATES.INACTIVO : STATES.ACTIVO;
      const repsonse = (await this.adminRequest.editarProductoRequest(productoAux).toPromise());
      if (repsonse && repsonse.tipo) {
        this.toastService.showSuccess(`El producto ha sido ${productoAux.product_state == STATES.ACTIVO ? 'Activado' : 'Inactivado' }.`);
        this.cargarProductos();
      } else {
        this.toastService.showError('Error al actualizar el estado del producto.');
      };
    };
  
    public goToSubCategoria(subcategoria : any) {
      this.router.navigate(['/admin/listado-categorias-productos/categoria/' + this.category_idFromRoute + '/' + this.category_nameFromRoute + '/subcategorias/' + subcategoria.category_id + '/' + subcategoria.category_name]);
    };

    volver() {
      this.location.back();
    }

    public async openModalcrearProductos(producto : any = null) {
      const modal = await this.modalController.create({
        component: ModalCrearProductosComponent,
        cssClass: 'w800 hauto br8',
        componentProps: {
          editando: producto ? true : false,
          producto: {...producto},
          category_id: this.subcategoria_idFromRoute == '0' ? this.category_idFromRoute : this.subcategoria_idFromRoute
        }
      });
      await modal.present();
      const { data } = await modal.onWillDismiss();
      if (data) {
        this.cargarProductos();
      };
    };

    public async openModalcrearcategoria(categoria: any = null) {
      const modal = await this.modalController.create({
        component: ModalCrearCategoriaComponent,
        cssClass: 'w600 hauto br8',
        componentProps: {
          categoria: categoria ? {...categoria} : null,
          subcategoria : true , // Indica que es una subcategoría
          editando : categoria ? true : false,
          category_categoryid: this.category_idFromRoute,
        }
      });
      await modal.present();
      const { data } = await modal.onWillDismiss();
      if (data) {
        if(data?.success) this.cargarCategorias();
        else if(data?.update) this.obtenerCategoriaActual();
      
      };
    };
    
      public suscribeToEventGeneric() {
        this.coreStore.event$
        .pipe(
          takeUntil(this.unsubscribe$),
          filter((event) => event && event.type === 'refresh'),
          tap(async (event) => {
            // Cargar los salones al recibir el evento de refresco
            this.cargarCategorias();
          }),
        ).subscribe();
      };
};
