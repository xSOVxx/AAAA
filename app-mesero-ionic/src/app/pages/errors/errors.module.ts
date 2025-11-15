import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageNotFoundPage } from './page-not-found/page-not-found.page';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    PageNotFoundPage
  ],
  imports: [
    IonicModule,
    FormsModule,
    CommonModule
  ]
})
export class ErrorsModule { }
