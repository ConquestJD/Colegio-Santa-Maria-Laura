import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  isMenuOpen = signal(false);
  openDropdown = signal<string | null>(null);

  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }

  toggleDropdown(dropdown: string) {
    this.openDropdown.update(current => 
      current === dropdown ? null : dropdown
    );
  }
}
