import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, RouterTestingModule],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should toggle navbar background on scroll', async () => {
    const scrollState = { scrollTop: 0 };
    Object.defineProperty(document, 'scrollingElement', {
      configurable: true,
      get: () => scrollState
    });

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const navbar = fixture.nativeElement.querySelector('.navbar') as HTMLElement;
    expect(navbar).toBeTruthy();
    expect(navbar.classList.contains('navbar-transparent')).toBeTruthy();
    expect(navbar.classList.contains('navbar-solid')).toBeFalsy();

    scrollState.scrollTop = 100;
    window.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();

    expect(navbar.classList.contains('navbar-transparent')).toBeFalsy();
    expect(navbar.classList.contains('navbar-solid')).toBeTruthy();
  });
});
