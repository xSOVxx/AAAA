import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ModalPrecuentaComponent } from '../modals/modal-precuenta/modal-precuenta.component';
import { ModalEnviarComponent } from '../modals/modal-enviar/modal-enviar.component';
import { ModalNotaComponent } from '../modals/modal-nota/modal-nota.component';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertComponent } from '../modals/alert/alert.component';
import { ModalDetalleProductoComponent } from '../modals/modal-detalle-producto/modal-detalle-producto.component';
import { EstadoService } from '../services/estado.service';
import { ModalAsignarCliennteComponent } from '../modals/modal-asignar-cliennte/modal-asignar-cliennte.component';
import { filter, Subject, Subscription, takeUntil, tap } from 'rxjs';
import { PantallaInicialComponentStore } from '../store/pantalla-inicial.store';
import { formatTwoDigits } from 'src/app/global/utils';
import { AdminRequest } from '../../admin/store/admin.request';
import { ESTADO_PEDIDO_COCINA, SI } from 'src/app/global/constans';
import { PantallaInicialRequest } from '../store/pantalla-inicial.request';
import { UtilityService } from 'src/app/global/services/utility.service';

@Component({
  selector: 'app-lista-mesas',
  templateUrl: './lista-mesas.component.html',
  styleUrls: ['./lista-mesas.component.scss'],
})
export class ListaMesasComponent {

  
  // Variables
  cargaInicial = true;
  private subscription!: Subscription;
  mostrarImpresion = false;
  estadoMesa: number = 0;
  cuentaSeleccionada: any = { codigo: 'todos', name: 'Todos' };
  clienteasignado: boolean = false;
  showBuscador: boolean = false;
  mostrarChat: boolean = true;

  subCuentas: any[] = [];
  cantidadSubcuentas = 2;
  listacategoria = this.estado.getCategorias();
  listadocombos = this.estado.getCombos();
  listadofavoritos = this.estado.getFavoritos();
  productoP = this.estado.getPopulares();

  // Arrays
  productosservidos=[
    { cantidadP: 1, status: 'D', statusColor: 'bg-[#20af93]', description: 'Pollo a la Brasa',  descrip: '1/4 de pollo', price: '50.00', isNormal: false, isCombo: false, showActions: false, nota: ''},
    { cantidadP: 2, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Combo Familiar', price: '120.00', isNormal: false, isCombo: true,
      comboItems: [
        { cantidad: 1, name: '1 Pollo a la Brasa', nota: ''},
        { cantidad: 1,name: 'Papas Fritas'  , nota: ''},
        { cantidad: 1,name: 'Ensalada'  , nota: ''},
        { cantidad: 1,name: '1L Gaseosa', nota: ''  }
      ],
      showActions: false,  nota: '' ,
    },
    { cantidadP: 3, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Arroz Chaufa', descrip: 'Familiar', price: '40.00', isNormal: true, isCombo: false, showActions: false, nota: '' },
    { cantidadP: 4, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Combo Parrillero', price: '150.00', isNormal: false, isCombo: true,
      comboItems: [
        { cantidad: 1,name: '1/2 Parrilla Mixta', nota: '' },
        { cantidad: 1,name: 'Chorizo', nota: '' },
        { cantidad: 1,name: 'Papas Fritas', nota: '' },
        { cantidad: 1,name: '1L Gaseosa', nota: '' }
      ],
      nota: '',
      showActions: false
    },
    { cantidadP: 3, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Arroz Chaufa', descrip: 'Familiar', price: '40.00', isNormal: true, isCombo: false, showActions: false, nota: '' },
    // { id: 3, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Arroz Chaufa', descrip: 'Familiar', price: 'S/40.00', isNormal: true, isCombo: false, showActions: false, nota: '' },
  ]

  items = [
    { id: 1, status: 'D', statusColor: 'bg-[#20af93]', description: 'Pollo a la Brasa', descrip: '1/4 de pollo', price: 'S/50.00', isNormal: false, isCombo: false, showActions: false},
    { id: 2, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Combo Familiar', price: '120.00', isNormal: false, isCombo: true, 
      comboItems: [
        { cantidad: 1, name: '1 Pollo a la Brasa', nota: '' },
        { cantidad: 1,name: 'Papas Fritas', nota: '' },
        { cantidad: 1,name: 'Ensalada', nota: '' },
        { cantidad: 1,name: '1L Gaseosa', nota: ''  }
      ],
      nota: '',
      showActions: false,
    },
    { id: 3, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Arroz Chaufa', descrip: 'Personal', price: 'S/40.00', isNormal: true, isCombo: false, showActions: false, nota: '' },
    { id: 4, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Combo Parrillero', price: '150.00', isNormal: false, isCombo: true,
      comboItems: [
        { cantidad: 1,name: '1/2 Parrilla Mixta', nota: '' },
        { cantidad: 1,name: 'Chorizo', nota: '' },
        { cantidad: 1,name: 'Papas Fritas', nota: '' },
        { cantidad: 1,name: '1L Gaseosa', nota: '' }
      ],
      nota: '',
      showActions: false
    },
    { id: 5, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Arroz Chaufa', descrip: 'Personal', price: 'S/40.00', isNormal: true, isCombo: false, showActions: false, nota: '' },
    { id: 6, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Arroz Chaufa', descrip: 'Personal', price: 'S/40.00', isNormal: true, isCombo: false, showActions: false, nota: '' },
  ];

  // Inyecciones
  private pantallaInicialComponentStore = inject(PantallaInicialComponentStore);
  private pantallaInicialRequest = inject(PantallaInicialRequest);
  private adminRequests = inject(AdminRequest);
  private utilyService = inject(UtilityService);

  // Obsersvables
  public mesa$ = this.pantallaInicialComponentStore.mesa$;
  public mesaError$ = this.pantallaInicialComponentStore.mesaError$;
  public mesaLoading$ = this.pantallaInicialComponentStore.mesaLoading$;
  public carta$ = this.pantallaInicialComponentStore.carta$;
  public cartaError$ = this.pantallaInicialComponentStore.pedidosPendienteList$;
  public productoList$ = this.pantallaInicialComponentStore.productoList$;
  public cartaLoading$ = this.pantallaInicialComponentStore.cartaLoading$;
  public pedidosList$ = this.pantallaInicialComponentStore.pedidosList$;
  public pedidosListLoading$ = this.pantallaInicialComponentStore.pedidosListLoading$;
  public pedidosPendienteList$ = this.pantallaInicialComponentStore.pedidosPendienteList$;
  public guardarPedidos$ = this.pantallaInicialComponentStore.guardarPedidos$;
  public guardarPedidosError$ = this.pantallaInicialComponentStore.guardarPedidosError$;
  public guardarPedidosLoading$ = this.pantallaInicialComponentStore.guardarPedidosLoading$;
  public productosSimples$ = this.pantallaInicialComponentStore.productosSimples$;

  public unsubscribe$ = new Subject<void>();

  // Variables de la vista
  public tableeIdFromRoute: string | null = null;
  public carta: any[] = [];
  public productosSimples: any[] = [];
  public vista : 'pedidos' | 'carta' = 'pedidos'; // Variable para controlar la vista de pedidos o carta
  public ESTADO_PEDIDO_COCINA = ESTADO_PEDIDO_COCINA;

  public formatTwoDigits = formatTwoDigits;

  constructor(
    private modalController: ModalController,
    private route:ActivatedRoute,
    public estado: EstadoService,
    private router: Router,
  ) { };

  public ionViewWillEnter() {

    // Inicializar el store
    this.unsubscribe$ = new Subject<void>();

    // Inicializar variables
    this.carta = [];

    // Obtener el ID de la mesa desde la ruta
    this.tableeIdFromRoute = this.route.snapshot.paramMap.get('tablee_id');
    // Si no hay cosa que es dificil , lo mandamos a la vista principal
    if (!this.tableeIdFromRoute) {
      this.router.navigate(['/pantalla-inicial']);
      return;
    };

    // Cargar la mesa por ID al entrar a la vista
    this.loadMesaById(this.tableeIdFromRoute);

    // cargamos los pedidos
    this.loadPedidos();

    // suscribirse a la carta , la idea es que si ya existe la carta no se vuelva a cargar a menos que se haga un refresh
    this.suscribeToCarta();

    // suscribirse a la respuesta de guardar pedidos
    this.suscribeToGuardarPedidos();

    // Suscribirse a la lista de productos
    this.suscribeToProductosSimples();
    
  };

  public ionViewWillLeave() {
    // Limpiar el estado al salir de la vista
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
    this.unsubscribe$.unsubscribe();
  };

  // Cargar Carta
  public loadCarta() {
    // Cargar la carta al entrar a la vista
    this.pantallaInicialComponentStore.cartaEffect({});
  };
  public suscribeToCarta() {
    // Suscribirse a la carta
    this.carta$
      .pipe(
        takeUntil(this.unsubscribe$),
        tap(async (carta) => {
          // Verificar si la carta está vacía
          if (!carta || carta.length === 0) {
            // Cargar lista de categorias
            this.loadCarta();
            return;
          };

          this.carta = structuredClone(carta); // Clonar la carta para evitar referencias directas
          
        }),
      )
      .subscribe();
  };
  public suscribeToProductosSimples() {
    // Suscribirse a la lista de productos
    this.productosSimples$
      .pipe(
        takeUntil(this.unsubscribe$),
        filter((productos) => productos && productos.length > 0),
        tap(async (productos) => {
          this.productosSimples = structuredClone(productos); // Clonar la lista de productos para evitar referencias directas
        }),
      )
      .subscribe();
  };

  // Cargar categorias
  public loadListaCategorias() {
    const params = {}
    // Cargar los salones al entrar a la vista
    this.pantallaInicialComponentStore.categoriesEffect(params);
  };
  // Cargamos la mesa 
  public loadMesaById(tablee_id: string) {
    // Cargar la mesa por ID al entrar a la vista
    this.pantallaInicialComponentStore.mesaEffect({ tablee_id });
  };
  // cargamos los pedidos
  public loadPedidos() {
    // Cargar los pedidos al entrar a la vista
    this.pantallaInicialComponentStore.pedidosEffect({ tablee_id: this.tableeIdFromRoute , esPedido : SI });
  };

  // Suscribirse a las categorias
  public suscribeToCategorias(){
      // Suscribirse a las mesas
      this.pantallaInicialComponentStore.cateogiaList$
      .pipe(
        takeUntil(this.unsubscribe$),
        filter((mesas) => mesas  && mesas.length > 0),
        tap(async (mesas) => {
          // this.salonSelected = {...this.salonSelected, mesas: [...mesas]};
        }),
      )
      .subscribe();
  };
  // suscrirse a la respuesta de guardar pedidos
  public suscribeToGuardarPedidos() {
    this.guardarPedidos$
      .pipe(
        takeUntil(this.unsubscribe$),
        filter((guardarPedidos) => guardarPedidos),
        tap(async (guardarPedidos) => {
              const modal = await this.modalController.create({
                component: AlertComponent,
                cssClass: 'w300 hauto br8',
                componentProps: {
                  title: 'El pedido se envió correctamente', 
                  message: 'Cocina lo ha recepcionado con éxito.',
                  type: 'success', 
                  confirmText: 'Aceptar', 
                  mostrarSuccess: true,
                  mostrarMessage: true,
                  mostrarCancelar: false,
                }
              });
              await modal.present();   2
              // Limpiar la lista de pedidos pendientes
              this.pantallaInicialComponentStore.patchState({
                pedidosPendienteList: [],
                guardarPedidos : null,
              });

              this.loadPedidos(); // Recargar los pedidos para actualizar la vista
              this.loadMesaById(this.tableeIdFromRoute ?? ''); // Recargar la mesa para actualizar la vista
        }),
      )
      .subscribe();
  };

  //  Utility
  public seleccionarVista(vista: 'pedidos' | 'carta') {
    this.vista = vista;
  };
  public cancelarPedidosParaEnviar() {
    this.pantallaInicialComponentStore.patchState({
      pedidosPendienteList: [],
      guardarPedidos: null,
    });
  };
  public seleccionarPedidoPendiente(pedido: any) {
    this.pantallaInicialComponentStore.agregarPedidoPendiente(pedido);
    this.vista = 'pedidos'; // Cambiar a la vista de pedidos
  };
  public aumentarCantidad(item: any, indexPorPedir: number = -1) {
    item.orderr_quantity++;
  };
  public disminuirCantidad(item: any, indexPorPedir: number = -1) {
    if (item.orderr_quantity > 1 || indexPorPedir > -1 ) {
      item.orderr_quantity--;
      // Si la cantidad llega a 0, eliminar el item de la lista de pedidos pendientes
      if (item.orderr_quantity === 0) {
        this.pantallaInicialComponentStore.eliminarPedidoPendiente(indexPorPedir);
        // Si no hay más pedidos pendientes, cambiar a la vista de carta
        // if (this.pantallaInicialComponentStore.pedidosPendienteList.length === 0) {
        //   this.vista = 'carta'; // Cambiar a la vista de carta si no hay pedidos pendientes
        // };
      };
    };
  };
  public async enviar() {
    const payload = {
      tablee_id: this.tableeIdFromRoute,
      store_id: 1,
      orders : [...this.pantallaInicialComponentStore.pedidosPendienteList]
    };
    this.pantallaInicialComponentStore.guardarPedidosEffect(payload);
  };

  public obtenerCuentaTotal() {
    return this.pantallaInicialComponentStore.obtenerCuentaTotal();
  };

  public getActionWidth(item: any): number {
    // const element = document.getElementById(`actions-${item.cantidadP}`);
    // if (!element) return 0;
    // return element.offsetWidth; // Obtiene el ancho real de las acciones
    const element1 = document.getElementById(`actions-${item.cantidadP}`);
    const element2 = document.getElementById(`actions-${item.description}`);

    const width1 = element1 ? element1.offsetWidth : 0;
    const width2 = element2 ? element2.offsetWidth : 0;

    return width1 + width2;
  };

  touchStartX = 0;
  touchMoveX = 0;
  hasMoved = false;
  threshold = 20; // Distancia mínima para activar el deslizamiento
  public onTouchStart(event: TouchEvent, item: any) {
    this.touchStartX = event.touches[0].clientX;
    this.hasMoved = false;
  };
  public onTouchMove(event: TouchEvent, item: any) {
    this.touchMoveX = event.touches[0].clientX;
    if (Math.abs(this.touchMoveX - this.touchStartX) > this.threshold) {
      this.hasMoved = true; // Solo activamos si hay un movimiento real
    }
  };
  public onTouchEnd(event: TouchEvent, item: any) {
    if (!this.hasMoved) return;
    let deltaX = this.touchMoveX - this.touchStartX;
    this.hideAllActions(); // Oculta otras opciones antes de mostrar la nueva
    // if (Math.abs(deltaX) > this.threshold) { // Evita activaciones accidentales
    // }
    if (deltaX < -this.threshold) {
      // Deslizar a la izquierda (mostrar acciones)
      item.showActions = true;
    } else if (deltaX > this.threshold) {
      // Deslizar a la derecha (ocultar acciones)
      item.showActions = false;
    }
  };
  public hideAllActions() {
    this.items.forEach((itm: any) => (itm.showActions = false));
  };
  
  // Modals
  public async modalasignarcliente() {
    const modal = await this.modalController.create({
      component: ModalAsignarCliennteComponent,
      cssClass: 'bt-10 modalamedias',
      initialBreakpoint: 1,
      breakpoints: [0, 1],
      componentProps: {
      }
    });

    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data && data.cliente) {
      this.actualizarMesa(data); // Actualizar la mesa con el cliente seleccionado
    };
  };

  public async actualizarMesa(payload: any) {
    if(!this.tableeIdFromRoute){
      return;
    };
    const mesa = {...this.pantallaInicialComponentStore.mesa};
    if (mesa) {
      if(payload?.cliente) {
        mesa.cliente = payload.cliente; // Asignar el cliente seleccionado a la mesa
        mesa.customer_id = payload.cliente.customer_id; // Asignar el ID del cliente a la mesa
      };

      const responseMesa = await this.adminRequests.editarMesaRequest(mesa).toPromise();
      if (!responseMesa || responseMesa.tipo == 'error') {
        this.pantallaInicialComponentStore.patchState({ mesaError: responseMesa?.mensajes ?? 'Error al actualizar la mesa.' });
        return;
      };
      this.loadMesaById(this.tableeIdFromRoute); // Recargar la mesa para actualizar la vista
    };
  };

   public async nota(event: Event, item: any) {
    event.stopPropagation(); // Evita que se active otro evento no deseado

    const modal = await this.modalController.create({
      component: ModalNotaComponent,
      cssClass: 'bt-10 modalamedias',
      initialBreakpoint: 1,
      breakpoints: [0, 1],
      componentProps: {
        producto: item ? structuredClone(item.productoBusqueda) : null, // Clonar el producto para evitar referencias directas
        nota : item.orderr_note || '' // Usar la nota existente o una cadena vacía
      }
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data) {
      item.orderr_note = data; // Guarda la nota en el objeto correspondiente
      this.actualizarPedido(item); // Actualiza el pedido con la nueva nota
    };
  };

  public async confirmarEliminacion(item: any, indexPorPedir: number = -1) {
    const modal = await this.modalController.create({
      component: AlertComponent,
      cssClass: 'w300 hauto br8',
      componentProps: {
        title:'Confirmar eliminación', 
        message:'¿Desea eliminar este pedido?',
        type:'delete', 
        confirmText:'Eliminar', 
        cancelText:'Cancelar',
        // mostrarCancelar: false,
        mostrarDelete: true,
        mostrarMessage: true,
      }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      // Si se confirma la eliminación, eliminar el pedido
      this.eliminarPedido(item, indexPorPedir);
    };
  };

  public async modalProductos(item: any, indexPorPedir: number = -1, esPedido: boolean = false) {
    const modal = await this.modalController.create({
      component: ModalDetalleProductoComponent,
      cssClass:'bt-10 modalamedias',
      initialBreakpoint: 1,
      breakpoints: [0, 1],
      componentProps: { 
        pedido : esPedido ? (item ? structuredClone(item) : null) : null, // Clonar el pedido para evitar referencias directas
        producto: esPedido ? (item ? structuredClone(item.productoBusqueda) : null) : item , // Clonar el producto para evitar referencias directas 
      }
    });

    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data && data.pedido) {
      // Si se ha proporcionado un pedido, actualizarlo
      if (esPedido) {
        // Si es un pedido existente, actualizarlo en la lista de pedidos pendientes
        this.actualizarPedido(data.pedido, indexPorPedir);
      } else {
        // Si es un nuevo pedido, agregarlo a la lista de pedidos pendientes
        this.seleccionarVista('pedidos'); // Cambiar a la vista de pedidos
        this.pantallaInicialComponentStore.agregarPedidoPendiente(data.pedido);
      };
     
    };
  };

  public async actualizarPedido(pedido: any, indexPorPedir: number = -1) {
      if (indexPorPedir > -1) {
        this.pantallaInicialComponentStore.actualizarPedidoPendiente({index : indexPorPedir, pedido : pedido});
      } else {
        // Si no hay indexPorPedir, actualizamos el pedido por ID
        const loading = await this.utilyService.mostrarLoading('Actualizando pedido...');
        const response = await this.pantallaInicialRequest.editarOrderRequest(pedido).toPromise();
        loading.dismiss(); // Descartar el loading después de la respuesta
        if (!response || response.tipo === 'error') {
          this.pantallaInicialComponentStore.patchState({ guardarPedidosError: response?.mensajes ?? 'Error al actualizar el pedido.' });
          return;
        };
        // recargar los pedidos para actualizar la vista
        this.loadPedidos();
      };
  };

  public async eliminarPedido(pedido: any, indexPorPedir: number = -1) {
    if (indexPorPedir > -1) {
      this.pantallaInicialComponentStore.eliminarPedidoPendiente(indexPorPedir);
    }else {
      const loading = await this.utilyService.mostrarLoading('Eliminando pedido...');
      const response = await this.pantallaInicialRequest.eliminarOrderRequest(pedido.orderr_id).toPromise();
      loading.dismiss(); // Descartar el loading después de la respuesta
      if (!response || response.tipo === 'error') {
        this.pantallaInicialComponentStore.patchState({ guardarPedidosError: response?.mensajes ?? 'Error al eliminar el pedido.' });
        return;
      };
      // recargar los pedidos para actualizar la vista
      this.loadPedidos();
    };
  };
  
};;
