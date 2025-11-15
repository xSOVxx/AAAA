import { Component, Input, OnInit, Output } from '@angular/core';
import { EstadoService } from 'src/app/pages/pantalla-inicial/services/estado.service';

@Component({
  selector: 'app-chat-soporte',
  templateUrl: './chat-soporte.component.html',
  styleUrls: ['./chat-soporte.component.scss'],
})
export class ChatSoporteComponent  implements OnInit {  
  chatExpandido = false;
  mostrarSoporte = true;
  intervalo: any;
  
  constructor(
    private chat: EstadoService
  ) { }

  ngOnInit() {
    this.chat.chatExpandido$.subscribe(estado => {
      this.chatExpandido = estado;

      if (!this.chatExpandido) {
        this.iniciarAlternancia();
      } else {
        this.mostrarSoporte = true; // Restaurar "Chat con soporte" cuando se expande el chat
      }
    });
  }

  iniciarAlternancia() {
    if (this.intervalo) {
      clearInterval(this.intervalo); // Evita múltiples intervalos
    }
  
    this.intervalo = setTimeout(() => {
      if (!this.chatExpandido) {
        this.mostrarSoporte = false; // Cambiar a la notificación
      }
    }, 5000);
  }

  toggleContenido() {
    this.chatExpandido = !this.chatExpandido;
    this.chat.actualizarChatExpandido(this.chatExpandido);
  }
  eliminarChat(){
    this.chat.eliminarChat();
  }
}
