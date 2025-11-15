import { TestBed } from '@angular/core/testing';

import { DivisionCuentaService } from './division-cuenta.service';

describe('DivisionCuentaService', () => {
  let service: DivisionCuentaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DivisionCuentaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
