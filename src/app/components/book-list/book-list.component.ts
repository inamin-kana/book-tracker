import { NgFor } from '@angular/common';
import { Component, inject } from '@angular/core';
import { BookService } from 'src/app/services/book.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [NgFor],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent {
  public books_service = inject(BookService);

  onToggle(id: string) {
    this.books_service.toggleStatus(id);
  }
} 