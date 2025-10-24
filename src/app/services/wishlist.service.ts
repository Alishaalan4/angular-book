import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import type { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private readonly WISHLIST_KEY = 'bookstore_wishlist';
  private wishlistSubject = new BehaviorSubject<number[]>([]);
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.loadWishlist();
  }

  private loadWishlist() {
    if (this.isBrowser) {
      const savedWishlist = localStorage.getItem(this.WISHLIST_KEY);
      if (savedWishlist) {
        this.wishlistSubject.next(JSON.parse(savedWishlist));
      }
    }
  }

  private saveWishlist(wishlist: number[]) {
    if (this.isBrowser) {
      localStorage.setItem(this.WISHLIST_KEY, JSON.stringify(wishlist));
    }
    this.wishlistSubject.next(wishlist);
  }

  getWishlist(): Observable<number[]> {
    return this.wishlistSubject.asObservable();
  }

  addToWishlist(bookId: number) {
    const currentWishlist = this.wishlistSubject.value;
    if (!currentWishlist.includes(bookId)) {
      this.saveWishlist([...currentWishlist, bookId]);
    }
  }

  removeFromWishlist(bookId: number) {
    const currentWishlist = this.wishlistSubject.value;
    this.saveWishlist(currentWishlist.filter(id => id !== bookId));
  }

  isInWishlist(bookId: number): boolean {
    return this.wishlistSubject.value.includes(bookId);
  }

  clearWishlist() {
    this.saveWishlist([]);
  }
} 