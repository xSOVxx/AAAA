import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AdminPageRoutingModule } from './admin-routing.module';

import { AdminPage } from './admin.page';
import { CocinaComponent } from './components/cocina/cocina.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ComponentsModule } from 'src/app/shared/components/components.module';
import { ModalDetalleCocinaComponent } from './components/cocina/modal-detalle-cocina/modal-detalle-cocina.component';
import { SalonesMesasComponent } from './components/salones-mesas/salones-mesas.component';
import { ModalCrearSalonComponent } from './components/salones-mesas/modal-crear-salon/modal-crear-salon.component';
import { CategoriasProductosComponent } from './components/categorias-productos/categorias-productos.component';
import { SubcategoriasComponent } from './components/categorias-productos/subcategorias/subcategorias.component';
import { ModalCrearCategoriaComponent } from './components/categorias-productos/modal-crear-categoria/modal-crear-categoria.component';
import { ModalCrearProductosComponent } from './components/categorias-productos/modal-crear-productos/modal-crear-productos.component';
import { ListadoClientesComponent } from './components/listado-clientes/listado-clientes.component';
import { ModalCrearClienteComponent } from './components/listado-clientes/modal-crear-cliente/modal-crear-cliente.component';
import { ListadoUsuariosComponent } from './components/listado-usuarios/listado-usuarios.component';
import { NuevoUsuarioComponent } from './components/listado-usuarios/nuevo-usuario/nuevo-usuario.component';
import { InformeVentasComponent } from './components/informe-ventas/informe-ventas.component';
import { ModalDetalleInformeVentaComponent } from './components/informe-ventas/modal-detalle-informe-venta/modal-detalle-informe-venta.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AdminPageRoutingModule,
    FontAwesomeModule,
    ComponentsModule,
  ],
  declarations: [
    AdminPage,
    CocinaComponent,
    ModalDetalleCocinaComponent,
    SalonesMesasComponent,
    ModalCrearSalonComponent,
    CategoriasProductosComponent,
    SubcategoriasComponent,
    ModalCrearCategoriaComponent,
    ModalCrearProductosComponent,
    ListadoClientesComponent,
    ModalCrearClienteComponent,
    ListadoUsuariosComponent,
    NuevoUsuarioComponent,
    InformeVentasComponent,
    ModalDetalleInformeVentaComponent,
    DashboardComponent,
    
  ]
})
export class AdminPageModule {}
