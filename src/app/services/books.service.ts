import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BooksService {
  private books = [
    { id: 1, title: 'Angular Essentials', author: 'John Doe', image: 'assets/img/angular.webp' },
    { id: 2, title: 'Mastering TypeScript', author: 'ًWilliam Smith', image: 'assets/img/TYPE.jpg' },
    { id: 3, title: 'Lee Child Deep Down', author: 'Jack Reacher', image: 'assets/img/story.jpg' },
    { id: 4, title: 'Architecture and Constructions', author: 'Cyril M.Harris', image: 'assets/img/front.jpg' }
  ];

  getBooks() {
    return this.books;
  }

  getBookById(id: number) {
    return this.books.find(b => b.id === id);
  }
}
