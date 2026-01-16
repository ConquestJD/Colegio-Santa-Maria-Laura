import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElementosInstitucionales } from './elementos-institucionales';

describe('ElementosInstitucionales', () => {
  let component: ElementosInstitucionales;
  let fixture: ComponentFixture<ElementosInstitucionales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElementosInstitucionales]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElementosInstitucionales);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
