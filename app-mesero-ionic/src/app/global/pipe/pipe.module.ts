import {NgModule} from "@angular/core";
import {EstadoPipe} from "./estado.pipe";
import { FiltrarPorPerfilIdPipe } from "./perfiles.pipe";
import { TimeElapsedPipe } from "./time-elapsed.pipe";

@NgModule({
    exports: [EstadoPipe , FiltrarPorPerfilIdPipe, TimeElapsedPipe ],
    declarations: [EstadoPipe , FiltrarPorPerfilIdPipe, TimeElapsedPipe ]
})
export class PipeModule {

}
