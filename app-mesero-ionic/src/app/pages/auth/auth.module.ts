import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { UiModule } from 'src/app/ui/ui.module';
import { SigninPage } from './signin/signin.page';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { LoadingComponent } from 'src/app/shared/components/loading/loading.component';
import { ComponentsModule } from 'src/app/shared/components/components.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ValidacionDatosMeseroComponent } from './signin/validacion-datos-mesero/validacion-datos-mesero.component';

@NgModule({
  declarations: [
    SigninPage,
    ValidacionDatosMeseroComponent,
  ],
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    AuthRoutingModule,
    UiModule,
    ComponentsModule,
    FontAwesomeModule
  ]
})
export class AuthModule { }
