import { Injectable } from '@angular/core';
import { CoreComponentStore } from './store/core.store';
import { AuthStorageService } from './services/auth-storage.service';

export function initDataProviderFactory(provider: any) {
    return () => provider.initializeAppData();
}

@Injectable()
export class InitDataProvider {
    constructor(
        private _sharedPreferencesService: AuthStorageService,
        private _appCoreComponentStore: CoreComponentStore
    ) {}

    async initializeAppData() {
        /**
         * Descomenta la siguiente línea para cargar una sesión de ejemplo en el navegador.
         */
        const dataSession =
            await this._sharedPreferencesService.getDataSession();

        if (dataSession && dataSession.token && dataSession.token != '') {
            this._appCoreComponentStore.setSession(dataSession);
        }
    }
}
