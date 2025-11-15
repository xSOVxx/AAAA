import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-emptys',
  templateUrl: './emptys.component.html',
  styleUrls: ['./emptys.component.scss'],
})
export class EmptysComponent  implements OnInit {
  @Input() imageSrc: string = 'assets/img/empty.png';
  @Input() title: string = '';
  @Input() text: string = '';

  constructor() { }

  ngOnInit() {}

}
