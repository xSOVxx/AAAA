import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { pipe } from 'rxjs';
import { PipeModule } from '../global/pipe/pipe.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PipeModule
  ],
  exports: [
    PipeModule
  ],
})
export class UiModule { }
