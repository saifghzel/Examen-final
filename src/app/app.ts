import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { HeadBar } from './components/head-bar/head-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeadBar, HeadBar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  onSearch(event: { title: string; year: number | null }) {
    console.log('Recherche reçue :', event);
  }

  onReset() {
    console.log('Reset reçu');
  }
}
