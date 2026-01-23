import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar, RouterTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply solid background when not at top', () => {
    const f = TestBed.createComponent(Navbar);
    const c = f.componentInstance;
    c.isAtTop = false;
    f.detectChanges();

    const navbar = f.nativeElement.querySelector('.navbar') as HTMLElement;
    expect(navbar.classList.contains('navbar-solid')).toBeTruthy();
    expect(navbar.classList.contains('navbar-transparent')).toBeFalsy();
  });
});
