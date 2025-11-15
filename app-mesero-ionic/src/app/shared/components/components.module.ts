import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ComponentsRoutingModule } from './components-routing.module';
import { SidebarComponent } from './sidebar/sidebar.component';
import { NavCarruselComponent } from './nav-carrusel/nav-carrusel.component';
import { IonicModule } from '@ionic/angular';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ActionPopoverComponent } from './action-popover/action-popover.component';
import { LoadingComponent } from './loading/loading.component';
import { ImprimirComponent } from './imprimir/imprimir.component';
import { FormsModule } from '@angular/forms';
import { PinpadComponent } from './pinpad/pinpad.component';
import { TarjetasComponent } from './tarjetas/tarjetas.component';
import { ChatSoporteComponent } from './chat-soporte/chat-soporte.component';
import { BuscadorComponent } from './buscador/buscador.component';
import { EmptysComponent } from './emptys/emptys.component';
import { DummyComponent } from './dummy/dummy.component';

@NgModule({
  imports: [
    CommonModule,
    ComponentsRoutingModule,
    IonicModule,
    FontAwesomeModule,
    FormsModule
    
  ],
  declarations: [
    SidebarComponent, 
    NavCarruselComponent,
    ActionPopoverComponent,
    LoadingComponent, 
    ImprimirComponent, 
    PinpadComponent,
    TarjetasComponent,
    ChatSoporteComponent,
    BuscadorComponent,
    EmptysComponent,
    DummyComponent
  ],
  exports: [
    SidebarComponent, 
    ActionPopoverComponent, 
    NavCarruselComponent, 
    LoadingComponent,
    ImprimirComponent,
    PinpadComponent,
    TarjetasComponent,
    ChatSoporteComponent,
    BuscadorComponent,
    EmptysComponent,
    DummyComponent
  ]
})
export class ComponentsModule { }
