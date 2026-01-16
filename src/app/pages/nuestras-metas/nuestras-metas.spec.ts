import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuestrasMetas } from './nuestras-metas';

describe('NuestrasMetas', () => {
  let component: NuestrasMetas;
  let fixture: ComponentFixture<NuestrasMetas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuestrasMetas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuestrasMetas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
