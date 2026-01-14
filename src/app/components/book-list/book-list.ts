import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { BookService } from '../../services/book.service';
import { SearchBarComponent } from '../search-bar/search-bar';
import { Book } from '../../../interfaces/book';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, SearchBarComponent],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookListComponent implements OnInit {
  books: Book[] = [];
  loading = false;

  constructor(private bookService: BookService, private router: Router) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks() {
    this.loading = true;

    this.bookService.getBooks().subscribe({
      next: (data) => {
        this.books = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('getBooks error', err);
        this.loading = false;
      },
    });
  }

  onSearch(event: { title: string; year: number | null }) {
    const title = (event.title || '').trim();
    const year = event.year ?? null;

    if (title) {
      this.loading = true;
      this.bookService.searchByTitle(title).subscribe({
        next: (data) => {
          this.books = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('searchByTitle error', err);
          this.loading = false;
        },
      });
      return;
    }

    if (year) {
      this.loading = true;
      this.bookService.searchByYear(year).subscribe({
        next: (data) => {
          this.books = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('searchByYear error', err);
          this.loading = false;
        },
      });
      return;
    }

    this.loadBooks();
  }

  onReset() {
    this.loadBooks();
  }

  coverUrl(coverId?: number): string {
    return coverId
      ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
      : 'https://via.placeholder.com/90x130?text=No+Cover';
  }

  // ⚡ navigation rapide (pas de nouvel appel API côté details)
  goDetails(book: Book) {
    const id = book.key.split('/').pop()!;
    this.router.navigate(['/book', id], { state: { book } });
  }
}
