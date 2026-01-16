import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormacionDeValores } from './formacion-de-valores';

describe('FormacionDeValores', () => {
  let component: FormacionDeValores;
  let fixture: ComponentFixture<FormacionDeValores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormacionDeValores]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormacionDeValores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
