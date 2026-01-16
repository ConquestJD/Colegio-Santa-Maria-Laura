import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Primaria } from './primaria';

describe('Primaria', () => {
  let component: Primaria;
  let fixture: ComponentFixture<Primaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Primaria]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Primaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
