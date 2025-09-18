import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddBookComponent } from './add-book.component';
import { BookService } from 'src/app/services/book.service';
import { Router } from '@angular/router';

describe('AddBookComponent', () => {
  let component: AddBookComponent;
  let fixture: ComponentFixture<AddBookComponent>;

  let booksMock: { addBook: jest.Mock };
  let routerMock: { navigateByUrl: jest.Mock };

  beforeEach(async () => {
    booksMock = { addBook: jest.fn() };
    routerMock = { navigateByUrl: jest.fn() };
    
    await TestBed.configureTestingModule({
      imports: [AddBookComponent],
      providers: [
        { provide: BookService, useValue: booksMock },
        { provide: Router, useValue: routerMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddBookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it("Invalid: When it's blank, it'll not be saved even if submitted.", () => {
    component.addBookForm.setValue({
      title:  '',
      author: '',
      status: 'unread',
    });

    component.onSubmit();

    expect(component.addBookForm.invalid).toBe(true);
    expect(booksMock.addBook).not.toHaveBeenCalled();
    expect(routerMock.navigateByUrl).not.toHaveBeenCalled();
  });

  it('Valid: Call addBook and navigate to /list', () => {
    component.addBookForm.setValue({
      title:  'Example title',
      author: 'Example name',
      status: 'unread',
    });

    component.onSubmit();

    expect(booksMock.addBook).toHaveBeenCalledWith({
      title:  'Example title',
      author: 'Example name',
      status: 'unread',
    });
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/list');
  });
}); 