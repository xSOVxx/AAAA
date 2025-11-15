import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PantallaInicialPage } from './pantalla-inicial.page';

describe('PantallaInicialPage', () => {
  let component: PantallaInicialPage;
  let fixture: ComponentFixture<PantallaInicialPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(PantallaInicialPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
