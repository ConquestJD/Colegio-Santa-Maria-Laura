import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormacionDeFamilia } from './formacion-de-familia';

describe('FormacionDeFamilia', () => {
  let component: FormacionDeFamilia;
  let fixture: ComponentFixture<FormacionDeFamilia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormacionDeFamilia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormacionDeFamilia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
