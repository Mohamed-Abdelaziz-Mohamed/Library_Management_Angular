import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { BooksService } from '../../services/books.service';
import { FooterComponent } from '../footer/footer.component';
import { NavComponent } from '../../nav/nav.component';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule,FooterComponent,NavComponent],
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.css']
})
export class BooksComponent implements OnInit {
  books: any[] = [];
  filteredBooks: any[] = [];
  searchTerm: string = '';

  constructor(private booksService: BooksService, private router: Router) {}

  ngOnInit(): void {
    this.books = this.booksService.getBooks();
    this.filteredBooks = this.books;
  }

  searchBooks() {
    this.filteredBooks = this.books.filter(book =>
      book.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  goToDetails(id: number) {
    this.router.navigate(['/books', id]);
  }
}
