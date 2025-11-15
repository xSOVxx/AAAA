import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ValidacionDatosMeseroComponent } from './validacion-datos-mesero.component';

describe('ValidacionDatosMeseroComponent', () => {
  let component: ValidacionDatosMeseroComponent;
  let fixture: ComponentFixture<ValidacionDatosMeseroComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ValidacionDatosMeseroComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ValidacionDatosMeseroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
