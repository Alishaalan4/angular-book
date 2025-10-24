import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import type { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private books: Book[] = [
    {
      id: 1,
      title: 'Where Are You',
      imagePath: 'assets/photos/Where Are You.jpg',
      description: 'A compelling journey of self-discovery and adventure.',
      price: 29.99,
      rating: 4.5
    },
    {
      id: 2,
      title: 'Muscle Cars',
      imagePath: 'assets/photos/Muscle Cars.jpg',
      description: 'An extensive guide to classic American muscle cars.',
      price: 34.99,
      rating: 4.8
    },
    {
      id: 3,
      title: 'Hack Your Education',
      imagePath: 'assets/photos/Hack Your Education.jpg',
      description: 'Revolutionary approaches to modern learning and education.',
      price: 24.99,
      rating: 4.6
    },
    {
      id: 4,
      title: 'Good V Good L',
      imagePath: 'assets/photos/Good V Good L.jpg',
      description: 'Exploring the nuances of morality and decision-making.',
      price: 27.99,
      rating: 4.3
    },
    {
      id: 5,
      title: 'Animal Spirit',
      imagePath: 'assets/photos/Animal Spirit.jpg',
      description: 'A deep dive into the spiritual connection with nature.',
      price: 26.99,
      rating: 4.7
    },
    {
      id: 6,
      title: 'Artist II',
      imagePath: 'assets/photos/Artist II.jpg',
      description: 'The second volume in the acclaimed series about artistic mastery.',
      price: 32.99,
      rating: 4.9
    },
    {
      id: 7,
      title: 'Van Gogh',
      imagePath: 'assets/photos/Van Gogh.jpg',
      description: 'A comprehensive biography of the legendary artist.',
      price: 39.99,
      rating: 4.8
    },
    {
      id: 8,
      title: 'Spring is in the Air',
      imagePath: 'assets/photos/Spring is in the Air.jpg',
      description: 'A delightful celebration of the spring season.',
      price: 23.99,
      rating: 4.4
    },
    {
      id: 9,
      title: 'Python',
      imagePath: 'assets/photos/Python.jpg',
      description: 'Master Python programming with practical examples.',
      price: 44.99,
      rating: 4.7
    },
    {
      id: 10,
      title: 'The Sorrows Of Young Werther',
      imagePath: 'assets/photos/The Sorrows Of Young Werther.jpg',
      description: 'Goethe\'s classic tale of romantic despair.',
      price: 19.99,
      rating: 4.6
    },
    {
      id: 11,
      title: 'Coffee Guide',
      imagePath: 'assets/photos/Coffe Guide.jpg',
      description: 'Everything you need to know about coffee.',
      price: 25.99,
      rating: 4.5
    },
    {
      id: 12,
      title: 'Take The Risk',
      imagePath: 'assets/photos/Take The Risk.jpg',
      description: 'A guide to calculated risk-taking in life and business.',
      price: 28.99,
      rating: 4.4
    },
    {
      id: 13,
      title: '1000 Chairs',
      imagePath: 'assets/photos/1000 Chairs.jpg',
      description: 'A visual history of chair design through the ages.',
      price: 49.99,
      rating: 4.8
    },
    {
      id: 14,
      title: 'The Polaroid',
      imagePath: 'assets/photos/The Polaroid.jpg',
      description: 'The story of instant photography revolution.',
      price: 35.99,
      rating: 4.6
    },
    {
      id: 15,
      title: 'Your Heart',
      imagePath: 'assets/photos/Your Heart.jpg',
      description: 'A guide to emotional well-being and heart health.',
      price: 27.99,
      rating: 4.7
    },
    {
      id: 16,
      title: 'Graphic Design',
      imagePath: 'assets/photos/Graphic Design.jpg',
      description: 'Principles and practices of modern graphic design.',
      price: 42.99,
      rating: 4.8
    },
    {
      id: 17,
      title: 'Your Soul',
      imagePath: 'assets/photos/Your Soul.jpg',
      description: 'Exploring spiritual growth and inner peace.',
      price: 26.99,
      rating: 4.5
    },
    {
      id: 18,
      title: 'The Passion Within',
      imagePath: 'assets/photos/The Passion Within.jpg',
      description: 'Discover and nurture your inner passions.',
      price: 29.99,
      rating: 4.6
    }
  ];

  private booksSubject = new BehaviorSubject<Book[]>(this.books);

  constructor() {
    this.loadBooks();
  }

  private loadBooks() {
    // Here we would typically load from an API
    // For now, we're using static data
    this.booksSubject.next(this.books);
  }

  getBooks(): Observable<Book[]> {
    return this.booksSubject.asObservable();
  }

  getBookById(id: number): Book | undefined {
    return this.books.find(book => book.id === id);
  }

  getFeaturedBooks(count: number = 8): Book[] {
    return this.books.slice(0, count);
  }

  searchBooks(query: string): Book[] {
    query = query.toLowerCase();
    return this.books.filter(book => 
      book.title.toLowerCase().includes(query) ||
      book.description.toLowerCase().includes(query)
    );
  }
} 