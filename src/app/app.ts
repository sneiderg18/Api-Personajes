import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RickList } from './features/rick-and-morty/components/rick-list/rick-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RickList],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('Api-Personajes');
}
