import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Blog } from './blog';

describe('Blog', () => {
  let component: Blog;
  let fixture: ComponentFixture<Blog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Blog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Blog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('busca igual con tildes, sin tildes y en mayúsculas', () => {
    const search = (text: string) => {
      component.searchQuery = text;
      return component.filteredPosts.map((p) => p.slug);
    };

    expect(search('educación').length).toBeGreaterThan(0);
    expect(search('educacion')).toEqual(search('educación'));
    expect(search('EDUCACION')).toEqual(search('educación'));
  });

  it('encuentra varias palabras aunque no estén seguidas', () => {
    component.searchQuery = 'batalla peruano';
    expect(component.filteredPosts.map((p) => p.slug)).toContain('batalla-tarapaca');
  });

  it('observa las tarjetas nuevas al filtrar, para que no queden invisibles', async () => {
    const observer = (component as unknown as { revealObserver: { observe: ReturnType<typeof vi.fn> } })
      .revealObserver;
    component.onSelectCategory('eventos');
    observer.observe.mockClear();
    await fixture.whenStable();

    const cards = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.blog-card, .blog-featured')
    );
    const observed = observer.observe.mock.calls.map(([el]) => el);
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.every((card) => observed.includes(card))).toBe(true);
  });
});
