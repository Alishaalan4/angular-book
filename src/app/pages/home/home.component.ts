import { Component, type OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatGridListModule } from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import type { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductDetailModalComponent } from '../../components/product-detail-modal/product-detail-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatGridListModule, ProductCardComponent],
  template: `
    <div class="home-container">
      <header class="hero">
        <h1>Welcome to Our Book Store</h1>
        <p>Discover your next favorite book</p>
      </header>
      
      <section class="featured-books">
        <h2>Featured Books</h2>
        <div class="books-grid">
          <app-product-card
            *ngFor="let book of featuredBooks"
            [book]="book"
            (viewDetails)="openBookDetails($event)"
          ></app-product-card>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      padding: 20px;
    }
    .hero {
      text-align: center;
      padding: 40px 20px;
      background: linear-gradient(135deg, #2196f3, #1976d2);
      color: white;
      border-radius: 8px;
      margin-bottom: 40px;
    }
    .hero h1 {
      font-size: 2.5rem;
      margin-bottom: 16px;
    }
    .hero p {
      font-size: 1.2rem;
      opacity: 0.9;
    }
    .featured-books {
      margin-bottom: 40px;
    }
    .featured-books h2 {
      font-size: 2rem;
      margin-bottom: 24px;
      color: #333;
    }
    .books-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 24px;
      padding: 20px 0;
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredBooks: Book[] = [];

  constructor(
    private bookService: BookService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.featuredBooks = this.bookService.getFeaturedBooks(8);
  }

  openBookDetails(bookId: number) {
    const book = this.bookService.getBookById(bookId);
    if (book) {
      this.dialog.open(ProductDetailModalComponent, {
        data: book,
        width: '800px',
        panelClass: 'product-detail-modal'
      });
    }
  }
}
