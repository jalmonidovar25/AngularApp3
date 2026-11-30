import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost/AngularApp3API/auth.php';

  // Register a new user
  register(name: string, email: string, password: string): Observable<any> {
    return this.http.post(this.apiUrl, {
      action: 'register',
      name,
      email,
      password
    });
  }

  // Login an existing user
  login(email: string, password: string): Observable<any> {
    return this.http.post(this.apiUrl, {
      action: 'login',
      email,
      password
    });
  }
}