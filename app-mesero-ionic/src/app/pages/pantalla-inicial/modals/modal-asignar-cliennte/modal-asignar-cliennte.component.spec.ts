import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ModalAsignarCliennteComponent } from './modal-asignar-cliennte.component';

describe('ModalAsignarCliennteComponent', () => {
  let component: ModalAsignarCliennteComponent;
  let fixture: ComponentFixture<ModalAsignarCliennteComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalAsignarCliennteComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ModalAsignarCliennteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
