import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AdminPage } from './admin.page';
import { CocinaComponent } from './components/cocina/cocina.component';
import { SalonesMesasComponent } from './components/salones-mesas/salones-mesas.component';
import { CategoriasProductosComponent } from './components/categorias-productos/categorias-productos.component';
import { SubcategoriasComponent } from './components/categorias-productos/subcategorias/subcategorias.component';
import { ListadoClientesComponent } from './components/listado-clientes/listado-clientes.component';
import { ListadoUsuariosComponent } from './components/listado-usuarios/listado-usuarios.component';
import { InformeVentasComponent } from './components/informe-ventas/informe-ventas.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

const routes: Routes = [
  {
    path: '',
    component: AdminPage,
    children: [
      {
        path: 'cocina',
        component: CocinaComponent,
      },
      {
        path: 'listado-salones-mesas',
        component: SalonesMesasComponent
      },
      {
        path: 'listado-categorias-productos',
        component: CategoriasProductosComponent
      },
      {
        path: 'listado-categorias-productos/categoria/:category_id/:category_name',
        component: SubcategoriasComponent
      },  
      {
        path: 'listado-categorias-productos/categoria/:category_id/:category_name/subcategorias/:subcategoria_id/:subcategoria_name',
        component: SubcategoriasComponent
      },
      {
        path: 'listado-clientes',
        component: ListadoClientesComponent
      },
      {
        path: 'listado-usuarios',
        component: ListadoUsuariosComponent
      },
      {
        path: 'informe-ventas',
        component: InformeVentasComponent
      },
      {
        path: 'dashboard',
        component: DashboardComponent
      },

    ],
  },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminPageRoutingModule {}
