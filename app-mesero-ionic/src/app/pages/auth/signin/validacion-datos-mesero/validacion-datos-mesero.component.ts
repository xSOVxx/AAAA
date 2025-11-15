import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';

@Component({
  selector: 'app-validacion-datos-mesero',
  templateUrl: './validacion-datos-mesero.component.html',
  styleUrls: ['./validacion-datos-mesero.component.scss'],
})
export class ValidacionDatosMeseroComponent  implements OnInit {
  @Output() usuarioValidado = new EventEmitter<string>();
  @Output() contrasenaValidado = new EventEmitter<string>();
  @Input() mostrarCaja: boolean = true;
  
  mostrarVista = false;
  cajaSeleccionada: any = null;
  usuario: string = '';
  contrasena: string = '';
  mostrarcontrasena: boolean = false;

  constructor() { }

  ngOnInit() {
    const cajaData = localStorage.getItem('cajaSeleccionada');
    if (cajaData) {
      this.cajaSeleccionada = JSON.parse(cajaData);
    }
  }

  actualizarUsuario(event: any) {
    this.usuario = event.detail.value;
    this.usuarioValidado.emit(this.usuario);
  }
  actualizarContrasena(event: any) {
    this.contrasena = event.target.value;
    this.contrasenaValidado.emit(this.contrasena);
  }
  togglePassword() {
    this.mostrarcontrasena = !this.mostrarcontrasena;
  }

}
