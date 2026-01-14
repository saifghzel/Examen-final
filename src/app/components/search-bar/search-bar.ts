import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBarComponent {
  title: string = '';
  year: number | null = null;

  @Output() search = new EventEmitter<{ title: string; year: number | null }>();
  @Output() reset = new EventEmitter<void>();

  onSearch() {
    this.search.emit({
      title: this.title.trim(),
      year: this.year,
    });
  }

  onReset() {
    this.title = '';
    this.year = null;
    this.reset.emit();
  }
}
