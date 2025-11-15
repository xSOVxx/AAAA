import { Pipe, PipeTransform, ChangeDetectorRef, NgZone } from '@angular/core';
import { getTimeElapsed } from '../utils';

@Pipe({
  name: 'timeElapsed',
  pure: false // ¡Importante para que se vuelva a evaluar!
})
export class TimeElapsedPipe implements PipeTransform {
  private lastValue: string = '';
  private timer: any;

  constructor(private cd: ChangeDetectorRef, private zone: NgZone) {}

  transform(date: string | Date): string {
    if (!this.timer) {
      this.zone.runOutsideAngular(() => {
        this.timer = setInterval(() => {
          this.zone.run(() => this.cd.markForCheck());
        }, 1000);
      });
    }

    this.lastValue = getTimeElapsed(date);
    return this.lastValue;
  }
}
