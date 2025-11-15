import {Pipe, PipeTransform} from "@angular/core";


@Pipe({
    name: 'icons'
})
export class CategoriaPipe implements PipeTransform {

    transform(value: any, ...args: any[]): any {
        return {
            "PRODUCTOS":value=='assets/images/image-curso-prod.png',
            "badge-orange": value=='COBRE',
            "badge-gray": value=='PLATA',
            "badge-amber": value=='ORO',
            "badge-blue": value=='DIAMANTE'
        }
    }


}