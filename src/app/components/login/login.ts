import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  email = '';
  password = '';
  message = '';

  // Login using registered account
  login(): void {
    this.authService.login(
      this.email,
      this.password
    ).subscribe({
      next: (response) => {
        this.message = response.message;

        // Store user information for display
        localStorage.setItem('user', JSON.stringify(response.user));

        // Redirect to the book list
        this.router.navigate(['/list']);
      },
      error: (error) => {
        this.message = error.error?.message || 'Login failed.';
        this.cdr.detectChanges();
      }
    });
  }
}