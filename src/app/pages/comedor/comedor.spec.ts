import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Comedor } from './comedor';

describe('Comedor', () => {
  let component: Comedor;
  let fixture: ComponentFixture<Comedor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comedor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Comedor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
