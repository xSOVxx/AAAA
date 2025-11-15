import { Component, Renderer2 } from '@angular/core';
import { EstadoService } from './pages/pantalla-inicial/services/estado.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  mostrarChat = false;
  chatExpandido = false;
  constructor(
    public chat: EstadoService,
    private renderer: Renderer2
  ) {}
  ngOnInit() {
    this.chat.mostrarChat$.subscribe((estado) => {
      this.mostrarChat = estado;
      this.actualizarClase();
    });

    this.chat.chatExpandido$.subscribe((expandido) => {
      this.chatExpandido = expandido;
      this.actualizarClase();
    });
  }

  private actualizarClase() {
    const ionContentList = document.querySelectorAll('ion-content'); // Seleccionamos todos los ion-content
    ionContentList.forEach(ionContent => {
      if (this.mostrarChat && !this.chatExpandido) {
        this.renderer.addClass(ionContent, 'chat-contraido');
      } else {
        this.renderer.removeClass(ionContent, 'chat-contraido');
      }
    });
  }

}
