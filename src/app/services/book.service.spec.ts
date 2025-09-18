jest.mock('uuid', () => ({ v4: () => '123' }));

import { TestBed } from '@angular/core/testing';
import { BookService } from './book.service';

describe('BookService', () => {
  let service: BookService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('BookList is empty', () => {
    expect(service.books()).toEqual([]);
  });

  it('Book can be added with addBook', () => {
    const id = service.addBook({ title: 'T', author: 'A', status: 'unread' });
    const added = service.books().find(b => b.id === id)!;

    expect(added.id).toBe('123');
    expect(added.title).toBe('T');
    expect(added.author).toBe('A');   
    expect(added.status).toBe('unread');
  });

  it('toggleStatus: unread --> read', ()=> {
    const id = service.addBook({ title: 'T', author: 'A', status: 'unread' });
    service.toggleStatus(id);
    expect(service.books().find(b => b.id === id)!.status).toBe('read');
  });

  it('toggleStatus: read --> unread', () => {
    const id = service.addBook({ title: 'X', author: 'Y', status: 'read' });
    service.toggleStatus(id);
    expect(service.books().find(b => b.id === id)!.status).toBe('unread');
  });

  it('Clear in ths book box', () => {
    service.addBook({ title:'A', author:'B', status:'read' });
    service.addBook({ title:'C', author:'D', status:'unread' });
    service.clear();
    expect(service.books()).toEqual([]);
  });
}); 