import { Component, type OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import type { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductDetailModalComponent } from '../../components/product-detail-modal/product-detail-modal.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    MatGridListModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    FormsModule,
    ProductCardComponent
  ],
  template: `
    <div class="products-container">
      <div class="search-bar">
        <mat-form-field appearance="outline">
          <mat-label>Search Books</mat-label>
          <input matInput [(ngModel)]="searchQuery" (ngModelChange)="onSearch()">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
      </div>
      <div class="books-grid">
        <app-product-card
          *ngFor="let book of filteredBooks"
          [book]="book"
          (viewDetails)="openBookDetails($event)"
        ></app-product-card>
      </div>

      <div *ngIf="filteredBooks.length === 0" class="no-results">
        <mat-icon>search_off</mat-icon>
        <p>No books found matching your search.</p>
      </div>
    </div>
  `,
  styles: [`
    .products-container {
      padding: 20px;
    }
    .search-bar {
      max-width: 600px;
      margin: 0 auto 32px;
    }
    mat-form-field {
      width: 100%;
    }
    .books-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
      padding: 16px;
    }
    .no-results {
      text-align: center;
      padding: 40px;
      color: #666;
    }
    .no-results mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
    }
    .no-results p {
      font-size: 1.2rem;
    }
  `]
})
export class ProductsComponent implements OnInit {
  books: Book[] = [];
  filteredBooks: Book[] = [];
  searchQuery: string = '';

  constructor(
    private bookService: BookService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.bookService.getBooks().subscribe(books => {
      this.books = books;
      this.filteredBooks = books;
    });
  }

  onSearch(): void {
    if (!this.searchQuery.trim()) {
      this.filteredBooks = this.books;
    } else {
      this.filteredBooks = this.bookService.searchBooks(this.searchQuery);
    }
  }

  openBookDetails(bookId: number): void {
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
