import { Component, Input, OnInit } from '@angular/core';
import { PopoverController } from '@ionic/angular';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

export interface Item {
  id: number;
  icon: IconProp;
  valor: string;
}
@Component({
  selector: 'app-action-popover',
  templateUrl: './action-popover.component.html',
  styleUrls: ['./action-popover.component.scss'],
})
export class ActionPopoverComponent  implements OnInit {

  @Input() items: Item[]= [];
  @Input() allowNavigation = false;
  @Input() vericon?: boolean;
  selectedOption: any;
  
  constructor(private popoverCtrl: PopoverController) { }

  ngOnInit() {}

  public closeModal(item: any) {
    if (item) {
      this.popoverCtrl.dismiss({ selectedFormat: item.valor });
    }  
  }

}
