import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'filtrarPorPerfilId' })
export class FiltrarPorPerfilIdPipe implements PipeTransform {
  transform(objetosArray: any[], perfilId: string): any[] {
    return objetosArray.filter(objeto => objeto.perfil_id !== perfilId && objeto.perfil_id != 1 );
  }
}
