import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { catchError, shareReplay, tap } from 'rxjs/operators';
import { Book } from '../../interfaces/book';

interface SubjectResponse {
  works: Book[];
}

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private readonly subjectUrl = 'https://openlibrary.org/subjects/computers.json';

  // ✅ Cache mémoire
  private books$?: Observable<Book[]>;
  private bookCache = new Map<string, Book>();

  constructor(private http: HttpClient) {}

  /** ✅ 1) getBooks(): retourne la liste des livres (CACHÉ) */
  getBooks(): Observable<Book[]> {
    if (!this.books$) {
      this.books$ = this.http.get<SubjectResponse>(this.subjectUrl).pipe(
        map((res) => res.works ?? []),
        // si erreur réseau => liste vide au lieu de planter l'app
        catchError((err) => {
          console.error('getBooks error', err);
          return of([] as Book[]);
        }),
        // ✅ garde la dernière valeur en cache et la partage entre tous les subscribers
        shareReplay(1)
      );
    }
    return this.books$;
  }

  /** ✅ 2) getBookById(id): CACHÉ */
  getBookById(id: string): Observable<Book> {
    const workKey = id.startsWith('/works/') ? id : `/works/${id}`;

    // ✅ si déjà en cache, retourne instantanément
    const cached = this.bookCache.get(workKey);
    if (cached) return of(cached);

    const url = `https://openlibrary.org${workKey}.json`;

    return this.http.get<any>(url).pipe(
      map((work) => {
        const book: Book = {
          key: work.key,
          title: work.title,
          first_publish_year: work.first_publish_date
            ? Number(String(work.first_publish_date).slice(0, 4))
            : undefined,
          subject: work.subjects,
        } as Book;

        return book;
      }),
      // ✅ stocke en cache
      tap((book) => this.bookCache.set(workKey, book))
    );
  }

  /** ✅ 3) searchByTitle(title): filtre côté client (grâce au cache getBooks) */
  searchByTitle(title: string): Observable<Book[]> {
    const q = title.trim().toLowerCase();
    if (!q) return this.getBooks();

    return this.getBooks().pipe(
      map((books) => books.filter((b) => (b.title ?? '').toLowerCase().includes(q)))
    );
  }

  /** ✅ 4) searchByYear(year): filtre côté client (grâce au cache getBooks) */
  searchByYear(year: number): Observable<Book[]> {
    if (!year) return this.getBooks();

    return this.getBooks().pipe(map((books) => books.filter((b) => b.first_publish_year === year)));
  }
}
