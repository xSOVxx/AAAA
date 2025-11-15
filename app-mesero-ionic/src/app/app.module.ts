import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { UiModule } from './ui/ui.module';
import { PagesModule } from './pages/pages.module';
import { fas } from '@fortawesome/pro-solid-svg-icons';
import { far } from '@fortawesome/pro-regular-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';
import { fal } from '@fortawesome/pro-light-svg-icons';
import {
  FaIconLibrary,
  FontAwesomeModule,
} from '@fortawesome/angular-fontawesome';
import { ComponentsModule } from './shared/components/components.module';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { InitializerProvider } from './global/initializer.provider';
import { CancelRequestService } from './global/interceptors/cancel.request.service';
import { CoreComponentStore } from './global/store/core.store';
import {
  InitDataProvider,
  initDataProviderFactory,
} from './global/init.data.provider';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { HttpTokenInterceptor } from './global/interceptors/interceptor.service';
import { AuthModule } from './pages/auth/auth.module';
@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    IonicModule.forRoot({ swipeBackEnabled: false }), //Es para desactivar el desplazamiento en la pantalla en IOS
    AppRoutingModule,
    UiModule,
    PagesModule,
    FontAwesomeModule,
    HttpClientModule,
    ComponentsModule,
  ],

  providers: [
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    InitializerProvider,
    CancelRequestService,
    CoreComponentStore,
    InitDataProvider,
    {
      provide: APP_INITIALIZER,
      useFactory: initDataProviderFactory,
      deps: [InitDataProvider],
      multi: true,
    },
    {
      // Intercepta las peticiones HTTP para agregar el token de autenticación
      provide: HTTP_INTERCEPTORS,
      useClass: HttpTokenInterceptor,
      multi: true,
    },
    {
      provide: RouteReuseStrategy,
      useClass: IonicRouteStrategy,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {
  constructor(library: FaIconLibrary) {
    // Add an icon to the library for convenient access in other components
    library.addIconPacks(fas, fab, far, fal);
  }
}
