import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './page/menu/menu';
import { Page1 } from './page/page1/page1';
import { Footer } from './page/component/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, Page1, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('netos');
}
