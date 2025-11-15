import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { authGuard } from './global/guards/auth.guard';
import { PageNotFoundPage } from './pages/errors/page-not-found/page-not-found.page';
import { authNotGuard } from './global/guards/authNot.guard';
import { redirectByRoleGuard } from './global/guards/role.guard';
import { DummyComponent } from './shared/components/dummy/dummy.component';

const routes: Routes = [
  {
    path: '',
    component: DummyComponent,
    canActivate: [redirectByRoleGuard],
  },
  {
    path: 'pantalla-inicial',
    loadChildren: () => import('./pages/pantalla-inicial/pantalla-inicial.module').then( m => m.PantallaInicialPageModule),
    canActivate: [authGuard],
  },
  {
    path: 'admin',
    loadChildren: () => import('./pages/admin/admin.module').then( m => m.AdminPageModule),
    canActivate: [authGuard],
  },
  {
    path: 'iniciar-sesion',
    loadChildren: () => import('./pages/auth/auth.module').then(m => m.AuthModule),
    canActivate: [authNotGuard],
  },
  {
    path: '**',
    pathMatch: 'full',
    component: PageNotFoundPage,
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
