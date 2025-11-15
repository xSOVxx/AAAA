import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-nav-carrusel',
  templateUrl: './nav-carrusel.component.html',
  styleUrls: ['./nav-carrusel.component.scss'],
})
export class NavCarruselComponent implements OnInit {
  @Input() items: any[] = [];
  @Output() tabChanged = new EventEmitter<string>();
  @Input() selectedItem : any = '';

  constructor() { }

  ngOnInit() {}

  selectItem(event: Event) {
    const value = (event as CustomEvent<any>).detail.value;
    // this.selectedItem = value;
    this.tabChanged.emit(value); // Emitir evento cuando se cambia la pestaña
  }

  public compareOptions(o1: any, o2: any): boolean {
    return o1 && o2 ? o1.lounge_id === o2.lounge_id : o1 === o2;
  };
}
