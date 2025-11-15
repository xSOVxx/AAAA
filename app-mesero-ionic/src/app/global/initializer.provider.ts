import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStorageService } from './services/auth-storage.service';
import { CoreComponentStore } from './store/core.store';

export const initializerProviderFactory = (provider: any) => {
    return () => provider.init();
};

@Injectable()
export class InitializerProvider {
    authStorageService = inject(AuthStorageService);
    coreComponentStore = inject(CoreComponentStore);

    constructor() {}

    async init() {
        const sesion = await this.authStorageService.getDataSession();

        if (sesion && sesion.token && sesion.token != '') {
            this.coreComponentStore.setSession(sesion);
        }
    }
}
