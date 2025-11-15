import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PantallaInicialPageRoutingModule } from './pantalla-inicial-routing.module';

import { PantallaInicialPage } from './pantalla-inicial.page';
import { ListaMesasComponent } from './lista-mesas/lista-mesas.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ComponentsModule } from 'src/app/shared/components/components.module';
import { ModalPresentacionesComponent } from './modals/modal-presentaciones/modal-presentaciones.component';
import { ModalPrecuentaComponent } from './modals/modal-precuenta/modal-precuenta.component';
import { ModalEnviarComponent } from './modals/modal-enviar/modal-enviar.component';
import { AlertComponent } from './modals/alert/alert.component';
import { ModalNotaComponent } from './modals/modal-nota/modal-nota.component';
import { ProductosComponent } from './productos/productos.component';
import { ModalDetalleProductoComponent } from './modals/modal-detalle-producto/modal-detalle-producto.component';
import { PagarComponent } from './pagar/pagar.component';
import { DetallePagoComponent } from './detalle-pago/detalle-pago.component';
import { ModalAsignarCliennteComponent } from './modals/modal-asignar-cliennte/modal-asignar-cliennte.component';
import { ModalRegistrarCliennteComponent } from './modals/modal-registrar-cliennte/modal-registrar-cliennte.component';
import { ModalMetodoPagoComponent } from './modals/modal-metodo-pago/modal-metodo-pago.component';
import { ModalIngresarPropinaComponent } from './modals/modal-ingresar-propina/modal-ingresar-propina.component';
import { ModalFechapagoComponent } from './modals/modal-fechapago/modal-fechapago.component';
import { UiModule } from 'src/app/ui/ui.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PantallaInicialPageRoutingModule,
    ComponentsModule,
    FontAwesomeModule,
    UiModule
  ],
  declarations: [
    PantallaInicialPage,
    ListaMesasComponent,
    AlertComponent,
    ProductosComponent,
    PagarComponent,
    DetallePagoComponent,

    // Modals
    ModalDetalleProductoComponent,
    ModalPresentacionesComponent,
    ModalPrecuentaComponent,
    ModalEnviarComponent,
    ModalNotaComponent,
    ModalAsignarCliennteComponent,
    ModalRegistrarCliennteComponent,
    ModalMetodoPagoComponent,
    ModalIngresarPropinaComponent,
    ModalFechapagoComponent,
  ]
})
export class PantallaInicialPageModule {}
