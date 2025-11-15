import {Pipe, PipeTransform} from "@angular/core";

@Pipe({
    name: 'estado'
})
export class EstadoPipe implements PipeTransform {


    transform(value: any, ...args: any[]): any {
        if(args.length > 0) {
            return {
                'badge-orange bg-orange-500':value=='Pendiente',
                'badge-blue bg-blue-500':value=='Proceso',
                'badge-primary bg-green-500':value=='Completo',
                'badge-red bg-red-500':value=='Rechazado',
                'badge-yellow bg-yellow-500':value=='Por definir',
                'badge-red text-xs text-center':value=='SI',
            }
        }

        return {
            'badge-orange bg-orange-500':value=='Pendiente',
            'badge-blue bg-blue-500':value=='Proceso',
            'badge-primary bg-green-500':value=='Completo',
            'badge-red bg-red-500':value=='Error',
            'badge-red text-xs text-center':value=='SI',
        }
    }


}