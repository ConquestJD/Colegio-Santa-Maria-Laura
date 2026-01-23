import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  isAtTop = signal(true);
  private scrollContainer?: HTMLElement;
  private routerSubscription?: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.bindScrollContainer();
    this.updateScrollState();

    this.routerSubscription = this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.bindScrollContainer();
        this.updateScrollState();
      });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    this.unbindScrollContainer();
  }

  @HostListener('window:scroll')
  @HostListener('document:scroll')
  onScroll(): void {
    this.updateScrollState();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.bindScrollContainer();
    this.updateScrollState();
  }

  private bindScrollContainer(): void {
    if (typeof document === 'undefined') return;
    const nextContainer = this.resolveScrollContainer();
    if (nextContainer === this.scrollContainer) return;
    this.unbindScrollContainer();
    this.scrollContainer = nextContainer ?? undefined;
    if (this.scrollContainer) {
      this.scrollContainer.addEventListener('scroll', this.onContainerScroll, { passive: true });
    }
  }

  private unbindScrollContainer(): void {
    if (this.scrollContainer) {
      this.scrollContainer.removeEventListener('scroll', this.onContainerScroll);
      this.scrollContainer = undefined;
    }
  }

  private updateScrollState(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const scrollTop = this.scrollContainer?.scrollTop ?? this.getDocumentScrollTop();
    this.isAtTop.set(scrollTop <= 0);
  }

  private getDocumentScrollTop(): number {
    if (typeof window === 'undefined' || typeof document === 'undefined') return 0;
    return (
      document.scrollingElement?.scrollTop ??
      window.scrollY ??
      document.documentElement.scrollTop ??
      document.body.scrollTop ??
      0
    );
  }

  private resolveScrollContainer(): HTMLElement | null {
    const candidates = [
      document.scrollingElement as HTMLElement | null,
      document.documentElement,
      document.body,
      document.querySelector('main.main-content') as HTMLElement | null
    ].filter(Boolean) as HTMLElement[];

    return candidates.find((element) => element.scrollHeight > element.clientHeight) ?? null;
  }

  private onContainerScroll = (): void => {
    this.updateScrollState();
  };
}
