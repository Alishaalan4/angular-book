import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
// import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTabsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule
  ],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  loginEmail = '';
  loginPassword = '';
  registerEmail = '';
  registerPassword = '';
  firstName = '';
  lastName = '';
  hidePassword = true;

  // constructor(private themeService: ThemeService) {}

  onLogin() {
    // Implement login logic
    console.log('Login:', { email: this.loginEmail, password: this.loginPassword });
  }

  onRegister() {
    // Implement register logic
    console.log('Register:', {
      email: this.registerEmail,
      password: this.registerPassword,
      firstName: this.firstName,
      lastName: this.lastName
    });
  }
}
