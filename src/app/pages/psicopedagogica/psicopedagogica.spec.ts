import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Psicopedagogica } from './psicopedagogica';

describe('Psicopedagogica', () => {
  let component: Psicopedagogica;
  let fixture: ComponentFixture<Psicopedagogica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Psicopedagogica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Psicopedagogica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
