import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import type { Book } from '../../models/book.model';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: /*html*/ `
    <mat-card class="product-card" [class.favorite]="isFavorite">
      <img mat-card-image [src]="book.imagePath" [alt]="book.title" class="book-image">
      <mat-card-content>
        <h2>{{ book.title }}</h2>
        <p>{{ book.description }}</p>
        <div class="price-rating">
          <span class="price">{{ '$' + book.price.toFixed(2) }}</span>
          <span class="rating">
            <mat-icon>star</mat-icon>
            {{ book.rating }}
          </span>
        </div>
      </mat-card-content>
      <mat-card-actions>
        <button mat-button color="primary" (click)="onViewDetails()">
          <mat-icon>visibility</mat-icon>
          View Details
        </button>
        <button mat-icon-button [color]="isFavorite ? 'warn' : ''" (click)="onToggleFavorite()">
          <mat-icon>{{ isFavorite ? 'favorite' : 'favorite_border' }}</mat-icon>
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .product-card {
      max-width: 300px;
      margin: 16px;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }
    .book-image {
      height: 400px;
      object-fit: cover;
    }
    mat-card-content h2 {
      margin: 16px 0;
      font-size: 1.2rem;
      font-weight: 500;
    }
    .price-rating {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }
    .price {
      font-size: 1.2rem;
      font-weight: 500;
      color: #2196f3;
    }
    .rating {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #ffd700;
    }
    mat-card-actions {
      display: flex;
      justify-content: space-between;
      padding: 8px 16px;
    }
    .favorite {
      border: 2px solid #f44336;
    }
  `]
})
export class ProductCardComponent {
  @Input() book!: Book;
  @Output() viewDetails = new EventEmitter<number>();

  constructor(private wishlistService: WishlistService) {}

  get isFavorite(): boolean {
    return this.wishlistService.isInWishlist(this.book.id);
  }

  onViewDetails(): void {
    this.viewDetails.emit(this.book.id);
  }

  onToggleFavorite(): void {
    if (this.isFavorite) {
      this.wishlistService.removeFromWishlist(this.book.id);
    } else {
      this.wishlistService.addToWishlist(this.book.id);
    }
  }
}
