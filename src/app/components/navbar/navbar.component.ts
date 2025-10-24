import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-toolbar color="primary" class="navbar">
      <div class="navbar-brand">
        <a routerLink="/" class="brand-link">
          <mat-icon>menu_book</mat-icon>
          <span>Bookstore</span>
        </a>
      </div>

      <nav class="navbar-links">
        <a mat-button routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
          <mat-icon>home</mat-icon>
          <span>Home</span>
        </a>
        <a mat-button routerLink="/products" routerLinkActive="active">
          <mat-icon>library_books</mat-icon>
          <span>Books</span>
        </a>
      </nav>

      <div class="navbar-actions">
        <a mat-button routerLink="/auth" routerLinkActive="active">
          <mat-icon>person</mat-icon>
          <span>Account</span>
        </a>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .navbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      padding: 0 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: var(--primary-color);
      color: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .navbar-brand {
      display: flex;
      align-items: center;
    }

    .brand-link {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: white;
      font-size: 1.4rem;
      font-weight: 500;
    }

    .navbar-links {
      display: flex;
      gap: 8px;
    }

    .navbar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    a {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .active {
      background-color: rgba(255, 255, 255, 0.1);
    }

    mat-icon {
      margin-right: 4px;
    }

    @media (max-width: 600px) {
      .navbar-links span,
      .navbar-actions span {
        display: none;
      }

      .brand-link span {
        display: none;
      }
    }
  `]
})
export class NavbarComponent {}
