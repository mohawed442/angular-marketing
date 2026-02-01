import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Home } from './shared/components/home/home';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { notification } from "./shared/components/notification/notification";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, notification],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('fresh_market');
}
