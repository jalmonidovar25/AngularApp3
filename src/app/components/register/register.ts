import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  name = '';
  email = '';
  password = '';
  message = '';

  // Register a new account
  register(): void {
    this.authService.register(
      this.name,
      this.email,
      this.password
    ).subscribe({
      next: (response) => {
        this.message = response.message;
        this.name = '';
        this.email = '';
        this.password = '';
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.message = error.error?.message || 'Registration failed.';
        this.cdr.detectChanges();
      }
    });
  }
}