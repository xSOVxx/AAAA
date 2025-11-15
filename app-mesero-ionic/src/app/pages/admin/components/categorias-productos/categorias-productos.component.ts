import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { EstadoService } from 'src/app/pages/pantalla-inicial/services/estado.service';
import { ModalCrearCategoriaComponent } from './modal-crear-categoria/modal-crear-categoria.component';
import { AdminComponentStore } from '../../store/admin.store';
import { PantallaInicialComponentStore } from 'src/app/pages/pantalla-inicial/store/pantalla-inicial.store';
import { ToastService } from 'src/app/global/services/toast.service';
import { formatTwoDigits } from 'src/app/global/utils';
import { SI } from 'src/app/global/constans';
import { CoreComponentStore } from 'src/app/global/store/core.store';
import { filter, Subject, takeUntil, tap } from 'rxjs';

@Component({
  selector: 'app-categorias-productos',
  templateUrl: './categorias-productos.component.html',
  styleUrls: ['./categorias-productos.component.scss'],
})
export class CategoriasProductosComponent  implements OnInit {

    // Inyecciones
    private adminComponentStore = inject(AdminComponentStore);
    private pantallaInicialComponentStore = inject(PantallaInicialComponentStore);
    private toastService = inject(ToastService);
    private coreStore = inject(CoreComponentStore);
  
    // Observables
    public unsubscribe$ = new Subject<void>();
    public categoriaList$ = this.adminComponentStore.categoriaList$;
    public categoriaListLoading$ = this.adminComponentStore.categoriaListLoading$;
    public categoriaListError$ = this.adminComponentStore.categoriaListError$;

    public formatTwoDigits = formatTwoDigits;
    public busqueda: string = '';


  constructor(
    private loadingService: EstadoService,
    private modalController: ModalController,
    private router: Router
  ) {};

  public ionViewWillEnter() {
    this.busqueda = '';
    // Cargar categorias
    this.cargarCategorias();
    // Suscribirse a eventos genéricos
    this.suscribeToEventGeneric();
    
  };

  public cargarCategorias(busqueda: string = '') {
    this.adminComponentStore.obtenerCategoriasEffect({category_name : busqueda , isGestion: SI , isPadre: SI});
  };

  public ngOnInit() {
  };

  public async openModalcrearcategoria() {
    const modal = await this.modalController.create({
      component: ModalCrearCategoriaComponent,
      cssClass: 'w600 hauto br8',
      componentProps: {
        subcategoria : false,
        editando : false,
      },
      backdropDismiss: true,
      keyboardClose: false,
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.cargarCategorias();
    };
  };
  
  public goTocategorias(category : any) {
    const category_id = category.category_id;
    // parseamos el nombre de la categoría para evitar problemas con espacios y caracteres especiales
    const category_name = category.category_name.replace(/ /g, '-').toLowerCase();
    this.router.navigate(['/admin/listado-categorias-productos/categoria/'+category_id+'/'+category_name]);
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
