import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstadoService {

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
    // { id: 3, status: 'S', statusColor: 'bg-[#257eb8]', description: 'Arroz Chaufa', descrip: 'Familiar', price: '40.00', isNormal: true, isCombo: false, showActions: false, nota: '' },
  ]

  setListaMesa(lista: any[]) {
    this.productosservidos = lista;
  }

  getListaMesa() {
    return this.productosservidos;
  }



// Variables
blockedTabs: number[] = [];
pantalla="cantidad"
public cantidadSubcuentas: number = 2;
mostrarSubcuentas: boolean = false;

private listacategoria = [
  { imagen: 'assets/img/catgras1.png', nombre: 'Ceviches' ,
    subcategorias : [
      {
        imagen: 'assets/img/catgras1.png', nombre: 'Ceviche conchas negras',
        producto:[
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche personal', total:'S/ 12.00'},
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche dual', total:'S/ 20.00'},
          {imagen: 'assets/img/emptyprod.png', nombre: 'Ceviche grande', total:'S/ 40.00'},
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche familiar', total:'S/ 120.00'},
        ]
      },
      {
        imagen: 'assets/img/catgras1.png', nombre: 'Ceviche filete',
        producto:[
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche personal', total:'S/ 12.00'},
          {imagen: 'assets/img/emptyprod.png', nombre: 'Ceviche dual', total:'S/ 20.00'},
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche grande', total:'S/ 40.00'},
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche familiar', total:'S/ 120.00'},
        ]
      },
    ],
    producto:[
      {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche personal', total:'S/ 12.00'},
      {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche dual', total:'S/ 20.00'},
      {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche grande', total:'S/ 40.00'},
      {imagen: 'assets/img/emptyprod.png', nombre: 'Ceviche familiar', total:'S/ 120.00'},
    ]
  },
  { imagen: 'assets/img/catgras2.png', nombre: 'Hamburguesas',
    subcategorias : [
      {
        imagen: 'assets/img/catgras2.png', nombre: 'Hamburguesas clásicas',
        producto:[
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche pequeña', total:'S/ 12.00'},
          {imagen: 'assets/img/emptyprod.png', nombre: 'Ceviche grande', total:'S/ 40.00'},
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche familiar', total:'S/ 120.00'},
        ]
      },
      {
        imagen: 'assets/img/catgras1.png', nombre: 'Hamburguesas royal',
        producto:[
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche pequeña', total:'S/ 12.00'},
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche grande', total:'S/ 40.00'},
          {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche familiar', total:'S/ 120.00'},
        ]
      },
    ] },
  { imagen: 'assets/img/catgras3.png', nombre: 'Bebidas' },
  { imagen: 'assets/img/catgras4.png', nombre: 'Bebidas Con alcohol' },
  { imagen: 'assets/img/emptyprod.png', nombre: 'Criollos' },
  { imagen: 'assets/img/catgras6.png', nombre: 'Pescados y mariscos' },
  { imagen: 'assets/img/catgras5.png', nombre: 'Criollos' },
  { imagen: 'assets/img/emptyprod.png', nombre: 'Pescados y mariscos' }
]
private listadocombos = [
  { imagen: 'assets/img/catgras3.png', nombre: 'Combo 1', total: 'S/ 12.00' },
  { imagen: 'assets/img/emptyprod.png', nombre: 'Combo 2', total: 'S/ 14.00' },
  { imagen: 'assets/img/catgras3.png', nombre: 'Combo 3', total: 'S/ 10.00' },
  { imagen: 'assets/img/catgras3.png', nombre: 'Combo 4', total: 'S/ 9.00' }
];
private listadofavoritos = [
  { imagen: 'assets/img/catgras2.png', nombre: 'Hamburgesa clasica', total: 'S/ 12.00' },
  { imagen: 'assets/img/emptyprod.png', nombre: 'Hamburgesa Royal', total: 'S/ 20.00' },
]
private productoP = [
  {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche personal', total:'S/ 12.00'},
  {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche dual', total:'S/ 20.00'},
  {imagen: 'assets/img/catgras1.png', nombre: 'Ceviche grande', total:'S/ 40.00'},
  {imagen: 'assets/img/emptyprod.png', nombre: 'Ceviche familiar', total:'S/ 120.00'},
]

// Observables 
  private dividirState = new BehaviorSubject<boolean>(false);
    mostrarDividir$ = this.dividirState.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();
  
  private actualizarMesasSubject = new BehaviorSubject<{ seccion: string, numero: string, estado: string } | null>(null);
  actualizarMesas$ = this.actualizarMesasSubject.asObservable();

  private actualizarPantallaInicialSubject = new BehaviorSubject<boolean>(false);
  actualizarPantallaInicial$ = this.actualizarPantallaInicialSubject.asObservable();

  private clienteAsignadoSubject = new BehaviorSubject<boolean>(false);
  clienteAsignado$ = this.clienteAsignadoSubject.asObservable();

  private chatIniciadoSource = new BehaviorSubject<boolean>(false);
  chatIniciado$ = this.chatIniciadoSource.asObservable();

  private mostrarChatSource = new BehaviorSubject<boolean>(false);
  mostrarChat$ = this.mostrarChatSource.asObservable();

  private chatExpandidoSource = new BehaviorSubject<boolean>(false);
  chatExpandido$ = this.chatExpandidoSource.asObservable();

  private cargaEvent = new Subject<void>(); // Evento para ejecutar carga()
  cargaObservable$ = this.cargaEvent.asObservable();

  private cantidadSubcuentasSubject = new BehaviorSubject<number>(2); // Mínimo 2
  cantidadSubcuentas$ = this.cantidadSubcuentasSubject.asObservable(); // Observable para escuchar cambios

  // Metods

// Vista de carga
  showLoading() {
    this.loadingSubject.next(true);
    setTimeout(() => {
      this.loadingSubject.next(false);
    }, 1000); // 1 segundo de duración
  }
// Mostrar la vista de unir mesas
  setMostrarDividir(valor: boolean) {
    this.dividirState.next(valor);
  }
// Actualiza la vista de mesas segun el estado del array
  actualizarMesa(seccion: string, numero: string, estado: string) {
    this.actualizarMesasSubject.next({ seccion, numero, estado });
  }
// cancela unir mesas
  ejecutarEditarPrincipal() {
    this.actualizarPantallaInicialSubject.next(true);
  }
// asigna un cliente en pagar 
  asignarCliente() {
    this.clienteAsignadoSubject.next(true);
  }

  setChatIniciado(valor: boolean) {
    this.chatIniciadoSource.next(valor);
  }
// abre el chat
  mostrarChat() {
    this.mostrarChatSource.next(true);
    this.chatExpandidoSource.next(true);
    this.setChatIniciado(true); 
  }
  ocultarChat() {
    this.chatExpandidoSource.next(false);
  }
  eliminarChat(){
    this.mostrarChatSource.next(false);
  }
  actualizarChatExpandido(expandido: boolean) {
    this.chatExpandidoSource.next(expandido);
  }
  activarCarga() {
    this.cargaEvent.next(); // Envía señal a los suscriptores
  }
  // para manejar las subcuentas
  setCantidadSubcuentas(cantidad: number) {
    this.cantidadSubcuentasSubject.next(cantidad);
  }
  getCantidadSubcuentas() {
    return this.cantidadSubcuentasSubject.value;
  }
  //buscador 
  getCategorias() {
    return this.listacategoria;
  }

  getCombos() {
    return this.listadocombos;
  }

  getFavoritos() {
    return this.listadofavoritos;
  }

  getPopulares() {
    return this.productoP;
  }
// guarda los estados de incidencias para bloquearlos
  guardarEstado(tabs: number[]) {
    this.blockedTabs = tabs;
  }

  obtenerEstado(): number[] {
    return this.blockedTabs;
  }
}
