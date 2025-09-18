import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BookService } from 'src/app/services/book.service';
import { BookStatus } from 'src/app/shared/models/book.model';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})

export class AddBookComponent {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private books = inject(BookService);

  submitted = false;

  addBookForm = this.formBuilder.nonNullable.group({
    title:  ['', [Validators.required]],
    author:  ['', [Validators.required]],
    status: ['unread' as BookStatus, [Validators.required]],
  });

  onSubmit() {
    this.submitted = true;
    if (this.addBookForm.invalid) return;

    // !_check in console
    // console.log('SAVED BOOK:', this.addBookForm.getRawValue());

    this.books.addBook(this.addBookForm.getRawValue()); 

    // !_check in console
    // console.log('CHECK BOOK LIST:', this.books);

    this.addBookForm.reset({ title: '', author: '', status: 'unread' });
    this.submitted = false;
    this.router.navigateByUrl('/list');
  }
} 