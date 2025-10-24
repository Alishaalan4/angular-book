import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import type { Book } from '../../models/book.model';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-product-detail-modal',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: /*html*/ `
    <div class="modal-container">
      <h2 mat-dialog-title>{{ data.title }}</h2>
      <mat-dialog-content>
        <div class="book-details">
          <img [src]="data.imagePath" [alt]="data.title" class="book-image">
          <div class="info">
            <p class="description">{{ data.description }}</p>
            <div class="price">{{ '$' + data.price.toFixed(2) }}</div>
            <div class="rating">
              <mat-icon>star</mat-icon>
              <span>{{ data.rating }}/5</span>
            </div>
          </div>
        </div>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button (click)="onClose()">Close</button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .modal-container {
      padding: 20px;
      max-width: 600px;
    }
    .book-details {
      display: flex;
      gap: 20px;
      margin: 20px 0;
    }
    .book-image {
      width: 200px;
      height: 300px;
      object-fit: cover;
      border-radius: 4px;
    }
    .info {
      flex: 1;
    }
    .description {
      margin-bottom: 16px;
      line-height: 1.6;
    }
    .price {
      font-size: 1.5rem;
      font-weight: 500;
      color: #2196f3;
      margin: 16px 0;
    }
    .rating {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #ffd700;
    }
  `]
})
export class ProductDetailModalComponent {
  constructor(
    public dialogRef: MatDialogRef<ProductDetailModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Book,
    private wishlistService: WishlistService
  ) {}

  get isFavorite(): boolean {
    return this.wishlistService.isInWishlist(this.data.id);
  }

  toggleFavorite(): void {
    if (this.isFavorite) {
      this.wishlistService.removeFromWishlist(this.data.id);
    } else {
      this.wishlistService.addToWishlist(this.data.id);
    }
  }

  onClose(): void {
    this.dialogRef.close();
  }
}
