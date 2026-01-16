import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EducacionDiferenciada } from './educacion-diferenciada';

describe('EducacionDiferenciada', () => {
  let component: EducacionDiferenciada;
  let fixture: ComponentFixture<EducacionDiferenciada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducacionDiferenciada]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EducacionDiferenciada);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
