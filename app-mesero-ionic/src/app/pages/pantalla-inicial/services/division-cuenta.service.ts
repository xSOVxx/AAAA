import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DivisionCuentaService {
  private _productos = new BehaviorSubject<any[]>([]);
  private _subcuentas = new BehaviorSubject<any[]>([]);
  private _mostrarSubcuentas = new BehaviorSubject<boolean>(false);
  private _cuentaSeleccionada = new BehaviorSubject<any>(null);

  productos$ = this._productos.asObservable();
  subcuentas$ = this._subcuentas.asObservable();
  mostrarSubcuentas$ = this._mostrarSubcuentas.asObservable();
  cuentaSeleccionada$ = this._cuentaSeleccionada.asObservable();

  constructor() {
    this.inicializarSubcuentas();
  }

  setProductos(productos: any[]) {
    this._productos.next(productos);
  }

  setMostrarSubcuentas(mostrar: boolean) {
    this._mostrarSubcuentas.next(mostrar);
  }

  setCantidadSubcuentas(cantidad: number) {
    const subcuentas = [
      { codigo: 'todos', nombre: 'Todos', icono: 'file-invoice-dollar' }
    ];

    for (let i = 1; i <= cantidad; i++) {
      subcuentas.push({
        codigo: `C${i.toString().padStart(2, '0')}`,
        nombre: `C${i.toString().padStart(2, '0')}`,
        icono: 'file-invoice-dollar'
      });
    }

    this._subcuentas.next(subcuentas);
    this._cuentaSeleccionada.next(subcuentas[0]);
  }

  seleccionarCuenta(cuenta: any) {
    this._cuentaSeleccionada.next(cuenta);
  }

  asignarPedidoACuenta(pedidoId: number, cuentaCodigo: string, cantidad: number) {
    const productos = this._productos.value.map(p => {
      if (p.id === pedidoId) {
        return {
          ...p,
          cantidadP: p.cantidadP - cantidad,
          cuentaAsignada: p.cuentaAsignada || ''
        };
      }
      return p;
    });

    if (cantidad > 0) {
      const pedidoOriginal = this._productos.value.find(p => p.id === pedidoId);
      productos.push({
        ...pedidoOriginal,
        id: Date.now(), // Nuevo ID para el pedido dividido
        cantidadP: cantidad,
        cuentaAsignada: cuentaCodigo
      });
    }

    this._productos.next(productos);
  }

  private inicializarSubcuentas() {
    this.setCantidadSubcuentas(2);
  }

  getProductosPorCuenta(codigoCuenta: string) {
    const productos = this._productos.value;
    if (codigoCuenta === 'todos') return productos;
    return productos.filter(p => p.cuentaAsignada === codigoCuenta);
  }
}