import { Injectable, signal } from '@angular/core';
import { Book } from '../shared/models/book.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable({
  providedIn: 'root'
})

export class BookService {
  private books_signal = signal<Book[]>([]);

  readonly books = this.books_signal.asReadonly();

  // ADD: add the book in the list storage
  addBook(input: Omit<Book, 'id'>): string {
    const id = uuidv4();
    this.books_signal.update(bookList =>
      [{ id, ...input }, ...bookList]
    );
    return id;
  }

  // TOGGLE STATUS: update the book status
  toggleStatus(id: string): void {
    this.books_signal.update(bookList =>
      bookList.map(item =>
        item.id === id ? {...item, status: item.status === 'read' ? 'unread' : 'read'} : item
      )
    )
  }

  // Clear for test code 
  clear(): void { this.books_signal.set([]); }
} 