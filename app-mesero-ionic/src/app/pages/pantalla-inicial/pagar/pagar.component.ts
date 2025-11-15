import { IconName, IconProp } from '@fortawesome/fontawesome-svg-core';
import { ModalController, NavController } from '@ionic/angular';
import { Component, ViewChild, ElementRef,OnInit, inject } from '@angular/core';
import { ModalAsignarCliennteComponent } from '../modals/modal-asignar-cliennte/modal-asignar-cliennte.component';
import { ModalIngresarPropinaComponent } from '../modals/modal-ingresar-propina/modal-ingresar-propina.component';
import { ModalMetodoPagoComponent } from '../modals/modal-metodo-pago/modal-metodo-pago.component';
import { EstadoService } from '../services/estado.service';
import { PantallaInicialComponentStore } from '../store/pantalla-inicial.store';
import { HTTP_RESPONSE, NO, PAYMENT_METHODS, PAYMENT_METHODS_COLORS, PAYMENT_METHODS_ICONS, PAYMENT_METHODS_LABELS, SI } from 'src/app/global/constans';
import { AdminRequest } from '../../admin/store/admin.request';
import { ToastService } from 'src/app/global/services/toast.service';
import { Router } from '@angular/router';
import * as moment from 'moment';

interface MetodoPago {
  valor: string;
  icon: IconName;
  valorAux: string; // Opcional, para mantener compatibilidad con el valor original
  salepayment_method?: string; // Opcional, ya que no todos los métodos de pago tienen este campo
}
@Component({
  selector: 'app-pagar',
  templateUrl: './pagar.component.html',
  styleUrls: ['./pagar.component.scss'],
})
export class PagarComponent {
  
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
// Variables
  cargaInicial = true;
  metodoseleccionado=true
  clienteasignado: boolean = false;
  tipofacturaselec : any = 'Boleta';
  botonFinalizarHabilitado = false;
  isExpanded = true; 

  public tiposfacturacion=[
    {valor: 'Boleta'},
    {valor: 'Factura'},
    {valor: 'Nota de venta'},
  ];

  public metodosdepago : MetodoPago[] =[
    {valor: 'Efectivo', valorAux: 'Efectivo', icon:'money-bill-wave' as IconName, salepayment_method: PAYMENT_METHODS.TIPO_PAGO_EFECTIVO},
    {valor: 'Tarjeta',valorAux: 'Tarjeta', icon:'credit-card' as IconName, salepayment_method: PAYMENT_METHODS.TIPO_PAGO_TARJETA},
    // {valor: 'Dscto.', icon:'badge-percent' as IconName,},
    {valor: 'Yape', valorAux: 'yape',icon:'' as IconName, salepayment_method: PAYMENT_METHODS.TIPO_PAGO_YAPE},
    {valor: 'Plin', valorAux: 'plin', icon:'' as IconName, salepayment_method: PAYMENT_METHODS.TIPO_PAGO_PLIN},
    // {valor: 'Izipay', icon:'' as IconName,},
  ];

  pagos = [
    { tipo: 'efectivo', monto: 20, metodo: 'Efectivo', icono: ['fal', 'coins'] as IconProp, color: 'default' },
    { tipo: 'tarjeta', monto: 20, metodo: 'Mastercard - C444123123', icono: ['fal', 'credit-card'] as IconProp, color: 'default' },
    { tipo: 'descuento', monto: 20, metodo: 'Descuento en soles', icono: ['fal', 'badge-percent'] as IconProp, color: 'warning' },
    { tipo: 'credito', monto: 20, metodo: 'Crédito', icono: ['fal', 'money-check-edit-alt'] as IconProp, color: 'primary' },
    { tipo: 'yape', monto: 15, metodo: 'Yape cupón', icono: '' as IconProp, color: 'yape' },
    { tipo: 'plin', monto: 30, metodo: 'Plin', icono: '' as IconProp, color: 'default' },
    // { tipo: 'izipay', monto: 10, metodo: 'Izipay', icono: '' as IconProp, color: 'default' }
  ];

  public detalles = [
    { label: 'Efectivo (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Tarjeta (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Yape (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Plin (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Izipay (S/):', valor: 'S/ 11.50', tipo: 'efectivo'},
    { label: 'Subtotal:', valor: 'S/ 11.50', tipo: 'normal' },
    { label: 'Descuento:', valor: '-S/ 0.00', tipo: 'descuento' },
    { label: 'IGV (18%):', valor: 'S/ 0.50', tipo: 'normal' }
  ];

  // Inyecciones
  private pantallaInicialComponentStore = inject(PantallaInicialComponentStore);
  private adminRequests = inject(AdminRequest);
  private toastService = inject(ToastService);

  // Variables para el pago
  public pagoList : any[] = [];
  public PAYMENT_METHODS = PAYMENT_METHODS;
  public PAYMENT_METHODS_LABELS = PAYMENT_METHODS_LABELS;
  public PAYMENT_METHODS_ICONS = PAYMENT_METHODS_ICONS;
  public PAYMENT_METHODS_COLORS = PAYMENT_METHODS_COLORS;
  public SI = SI;
  public mesa : any = null;

  constructor(
    private navCtrl: NavController,
    private modalController : ModalController,
    private estado: EstadoService,
    private router: Router,
  ) {};

  public ionViewWillEnter() {

    // Validamos si no tenemos una mesa asignada
    if (!this.pantallaInicialComponentStore.mesa) {
      // Si no hay mesa asignada, redirigimos a la pantalla de inicio
      this.irAPantallaInicial();
      return;
    };

    // Cargamos el estado de la pantalla inicial
    this.carga();

    // Inicializar el estado al entrar a la vista
    this.inicializarEstado();

    // Cargar los pagos y la mesa
    this.mesa = {...this.pantallaInicialComponentStore.mesa};

  };

  public irAPantallaInicial() {
    // Redirigir a la pantalla inicial
    this.navCtrl.navigateRoot('/pantalla-inicial');
  };

  public inicializarEstado() {
    this.pagoList = [];
    this.mesa = null;
  };

  public insertarPago(
    salepayment_method : string = PAYMENT_METHODS.TIPO_PAGO_EFECTIVO,
    salepayment_cardid : string | null = null,
    salepayment_tip : string = NO,
    salepayment_amount : number = 0,
    card: any = null
  ) {

    // Si es tarjeta solo se puede pagar exacto

    const salepayment = {
      salepayment_method,
      salepayment_cardid,
      salepayment_tip,
      salepayment_amount,
      card, // Agregar la tarjeta si se proporciona
    };
    this.pagoList.push(salepayment);
  };

  public obtenerCuentaTotal() {
    return this.pantallaInicialComponentStore.obtenerCuentaTotal();
  };

  public obtenerTotalPagos() {
    return this.pagoList.reduce((total, pago) => total + (pago.salepayment_amount || 0), 0);
  };

  public carga() {
    this.cargaInicial = true; // Mostrar la vista temporalmente

    setTimeout(() => {
      this.cargaInicial = false; // Ocultar la vista
    }, 1000);
  };

  // Ver si es imagen para tipo de pago
  public esImagenPago(salepayment_method: string): boolean {
    return salepayment_method === PAYMENT_METHODS.TIPO_PAGO_YAPE || salepayment_method === PAYMENT_METHODS.TIPO_PAGO_PLIN ;
  };
  
  public eliminarPago(index: number) {
    this.pagoList.splice(index, 1);
  };

  // Metodo para actualizar la mesa
  public async actualizarMesa(payload: any) {
    const mesa = {...this.pantallaInicialComponentStore.mesa};
    if (mesa) {
      if(payload?.cliente) {
        mesa.cliente = payload.cliente; // Asignar el cliente seleccionado a la mesa
        mesa.customer_id = payload.cliente.customer_id; // Asignar el ID del cliente a la mesa
      };

      const responseMesa = await this.adminRequests.editarMesaRequest(mesa).toPromise();
      if (!responseMesa || responseMesa.tipo == 'error') {
        this.pantallaInicialComponentStore.patchState({ mesaError: responseMesa?.mensajes ?? 'Error al actualizar la mesa.' });
        this.irAPantallaInicial();
        return;
      };

      this.mesa = {...mesa}
      
    };
  };

  // Metods
  toggleExpand() {
    this.isExpanded = !this.isExpanded;
  };

  goBack(){
    this.navCtrl.back(); // Regresa a la página anterior
  };
  
  selectedMetodo: string | null = null;
  esImagen(metodo: string): boolean {
    return ['yape', 'plin', 'Izipay'].includes(metodo);
  };

  imagen(pago: string): boolean {
    return ['yape', 'plin'].includes(pago);
  };

  seleccionado(valor: any){
    this.tipofacturaselec = valor;
  };

  scrollHorizontally(direction: 'left' | 'right') {
    if (this.scrollContainer) {
      const scrollAmount = 100; // Cantidad de píxeles a desplazar
      this.scrollContainer.nativeElement.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth' // Movimiento suave
      });
    }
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
    if (data?.cliente) {
      this.actualizarMesa(data);
    };
  };

  public async modalingresarMonto() {

    const modal = await this.modalController.create({
      component: ModalIngresarPropinaComponent,
      cssClass: 'bt-10 modalamedias',
      initialBreakpoint: 1,
      breakpoints: [0, 1],
      componentProps: {
        totalVenta: this.pantallaInicialComponentStore.obtenerCuentaTotal() // Pasar el total de la venta al modal
      }
    });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.monto) {
      this.insertarPago(
        PAYMENT_METHODS.TIPO_PAGO_EFECTIVO,
        null,
        SI, // Usar el monto ingresado en el modal
        data.monto // Usar el mismo monto para el pago
      );
    };

  };

  public async abrirModalMetodoPago(metodo: any) {

    const faltante = this.pantallaInicialComponentStore.obtenerCuentaTotal() - this.obtenerTotalPagos();

    // Convertir 'Dscto.' a 'Descuento' antes de pasarlo al modal
    const metodoConvertido = metodo.valor === 'Dscto.' ? 'Descuento' : metodo.valor;
    this.selectedMetodo = metodoConvertido;
    const metodoModal = metodo.salepayment_method;
    const modal = await this.modalController.create({
      component: ModalMetodoPagoComponent,
      cssClass: 'bt-10 modalamedias',
      initialBreakpoint: 1,
      breakpoints: [0, 1],
      componentProps: {
        totalVenta: faltante*1 > 0 ? faltante : 0, // Pasar el total de la venta al modal
        metodoSeleccionado: metodoModal // Pasar el método seleccionado al modal
      }  
    });

    await modal.present();
    const { data } = await modal.onDidDismiss();
    if(data){
      // Verificar si se ha seleccionado un método de pago
        this.insertarPago(
          data.salepayment_method, // Método de pago seleccionado
          data.card_id, // Tarjeta seleccionada (si aplica)
          NO, // Si es un monto exacto, no es propina
          data.monto,// Monto seleccionado,
          data.card // Pasar la tarjeta completa si se seleccionó
        );
    };
   
  };

  // Utilitys
  public validarVenta() {
    // Validar si hay al menos un pago registrado != de propinas
    const pagosValidos = this.pagoList.filter(pago => pago.salepayment_tip !== SI);
    const pagoTotal = pagosValidos.reduce((total, pago) => total + (pago.salepayment_amount || 0), 0);
    const deuda = this.pantallaInicialComponentStore.obtenerCuentaTotal();
    if (pagoTotal < deuda) {
      this.toastService.showError('Debe registrar al menos un pago para continuar.');
      return false;
    };

    // Validar si hay un cliente asignado
    if (!this.mesa?.customer_id || this.mesa?.customer_id == 0) {
      this.toastService.showError('Debe asignar un cliente a la mesa antes de continuar.');
      return false;
    };

    // Mozo obligatorio
    if (!this.mesa?.tablee_mozoid || this.mesa?.tablee_mozoid == 0) {
      this.toastService.showError('Debe asignar un mozo a la mesa antes de continuar.');
      return false;
    };

    return true;
  };

  public armarPayload() {
    const payload: any = {
      store_id: '1', // ID de la tienda, se puede obtener del estado global si es necesario
      tablee_id: this.mesa.tablee_id, // ID de la mesa
      customer_id: this.mesa?.customer_id, // ID del cliente asignado
      store_mosoid: this.mesa?.tablee_mozoid, // ID del modo de tienda,
      sale_total: this.pantallaInicialComponentStore.obtenerCuentaTotal(), // Total de la venta
      sale_discount: 0, // Descuento aplicado, se puede ajustar según sea necesario
      sale_datecreation: moment().format('YYYY-MM-DD HH:mm:ss'), // Fecha de creación de la venta
      pagos : [...this.pagoList],
      detalle : [...this.armarPedidoList()], // Detalles de los pedidos
    };
    return payload;
  };

  // Armar pedidolist
  public armarPedidoList() {
    return this.pantallaInicialComponentStore.pedidosList.map((pedido : any) => ({
      tablee_id: this.mesa.tablee_id, // ID de la mesa
      saledetail_productid: pedido.orderr_productid,
      saledetail_price: pedido.orderr_price,
      saledetail_quantity: pedido.orderr_quantity,
      saledetail_discount: pedido.orderr_discount,
      saledetail_amount: pedido.orderr_amount,
      saledetail_note: pedido.product_presentations, // Si hay presentaciones
      saledetail_datecreation: moment().format('YYYY-MM-DD HH:mm:ss'), // Fecha de creación del detalle
    }));
  };

  public async finalizarPago() {
    if (!this.validarVenta()) {
      return; // Si la validación falla, no continuar
    };

    const payload = this.armarPayload();
    const response = await this.adminRequests.agregarVentaRequest(payload).toPromise();

    if (response && response.tipo === HTTP_RESPONSE.ERROR) {
      this.toastService.showError(response?.mensajes ?? 'Error al registrar el pago, por favor vuelta a intentarlo.');
      return;
    };

    // this.router.navigate(['/pantalla-inicial/detalle-pago', response?.data]);

    // Si todo sale bien, redirigir a la pantalla de inicio
    this.toastService.showSuccess('Venta registrado correctamente.');
    this.irAPantallaInicial();
  };

};
