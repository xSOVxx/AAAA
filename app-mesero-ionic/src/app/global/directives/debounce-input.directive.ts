import {
  Directive,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';
import { debounceTime, Subject } from 'rxjs';

@Directive({
  selector: '[debounceInput]',
})
export class DebounceInputDirective {
  @Input() debounceTime = 300; // Tiempo de debounce en milisegundos
  @Output() debounceInput = new EventEmitter<string>();
  private inputSubject = new Subject<string>();

  constructor() {
    this.inputSubject
      .pipe(debounceTime(this.debounceTime))
      .subscribe((value) => {
        this.debounceInput.emit(value);
      });
  }

  @HostListener('input', ['$event.target.value'])
  onInput(value: string) {
    this.inputSubject.next(value);
  }
}
