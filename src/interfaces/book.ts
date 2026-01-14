export interface AuthorRef {
  key: string; // ex: "/authors/OL2623461A"
  name: string; // ex: "Arthur C. Clarke"
}

export interface Book {
  key: string; // ex: "/works/OL17365W"
  title: string; // ex: "2001"
  edition_count: number;
  cover_id: number;
  cover_edition_key: string;
  first_publish_year: number;
  subject: string[];
  authors: AuthorRef[];
}
