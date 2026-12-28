import { TestBed } from '@angular/core/testing';
import { NoEncontrada } from './no-encontrada';

describe('NoEncontrada', () => {
  it('ofrece volver al inicio', async () => {
    const fixture = TestBed.createComponent(NoEncontrada);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('a[href="/"]')).toBeTruthy();
  });
});
