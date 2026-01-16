import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuestraInstitucion } from './nuestra-institucion';

describe('NuestraInstitucion', () => {
  let component: NuestraInstitucion;
  let fixture: ComponentFixture<NuestraInstitucion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuestraInstitucion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuestraInstitucion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
