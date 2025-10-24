import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule],
  template: `
    <div class="not-found-container">
      <mat-icon class="error-icon">error_outline</mat-icon>
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for doesn't exist or has been moved.</p>
      <button mat-raised-button color="primary" routerLink="/">
        <mat-icon>home</mat-icon>
        Return to Home
      </button>
    </div>
  `,
  styles: [`
    .not-found-container {
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 40px;
      color: #333;
    }
    .error-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #f44336;
      margin-bottom: 16px;
    }
    h1 {
      font-size: 6rem;
      margin: 0;
      color: #f44336;
    }
    h2 {
      font-size: 2rem;
      margin: 8px 0;
    }
    p {
      font-size: 1.2rem;
      color: #666;
      margin-bottom: 24px;
    }
    button {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `]
})
export class NotFoundComponent {}
