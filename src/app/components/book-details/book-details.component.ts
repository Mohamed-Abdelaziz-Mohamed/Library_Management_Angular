import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BooksService } from '../../services/books.service';
import { FooterComponent } from '../footer/footer.component';
import { NavComponent } from '../../nav/nav.component';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule,RouterModule,FooterComponent,NavComponent],
  templateUrl: './book-details.component.html',
  styleUrls: ['./book-details.component.css']
})
export class BookDetailsComponent implements OnInit {
  book: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private booksService: BooksService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.book = this.booksService.getBookById(id);

    if (!this.book) {
      this.router.navigate(['/books']);
    }
  }

  goBack() {
    this.router.navigate(['/books']);
  }
}
