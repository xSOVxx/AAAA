import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PantallaInicialPage } from './pantalla-inicial.page';
import { ListaMesasComponent } from './lista-mesas/lista-mesas.component';
import { ProductosComponent } from './productos/productos.component';
import { PagarComponent } from './pagar/pagar.component';
import { DetallePagoComponent } from './detalle-pago/detalle-pago.component';

const routes: Routes = [
  {
    path: '',
    component: PantallaInicialPage
  },
  {
    path: 'lista-mesas/:tablee_id',
    component: ListaMesasComponent
  },
  {
    path: 'productos',
    component: ProductosComponent
  },
  {
    path: 'pagar',
    component: PagarComponent
  },
  {
    path: 'detalle-pago/:sale_id',
    component: DetallePagoComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PantallaInicialPageRoutingModule {}
