import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { BookService } from '../../services/book.service';
import { Book } from '../../../interfaces/book';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetailsComponent implements OnInit {
  book: Book | null = null;
  loading = false;

  constructor(private route: ActivatedRoute, private bookService: BookService) {}

  ngOnInit(): void {
    // ✅ SSR safe: history existe seulement dans le navigateur
    const nav = typeof window !== 'undefined' ? (window.history.state as { book?: Book }) : null;

    if (nav && nav.book) {
      this.book = nav.book;
      this.loading = false;
      return;
    }

    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.loading = true;
    this.bookService.getBookById(id).subscribe({
      next: (data) => {
        this.book = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  coverUrl(coverId?: number): string {
    return coverId
      ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
      : 'https://via.placeholder.com/160x240?text=No+Cover';
  }
}
