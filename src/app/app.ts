import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopHeader } from './shared/top-header/top-header';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TopHeader, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
