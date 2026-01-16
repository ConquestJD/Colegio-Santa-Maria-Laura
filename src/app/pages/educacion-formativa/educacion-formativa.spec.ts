import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EducacionFormativa } from './educacion-formativa';

describe('EducacionFormativa', () => {
  let component: EducacionFormativa;
  let fixture: ComponentFixture<EducacionFormativa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducacionFormativa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EducacionFormativa);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
