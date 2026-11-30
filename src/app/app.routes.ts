import { Routes } from '@angular/router';
import { BookList } from './components/book-list/book-list';
import { BookAdd } from './components/book-add/book-add';
import { BookDelete } from './components/book-delete/book-delete';
import { BookUpdate } from './components/book-update/book-update';
import { Login } from './components/login/login';
import { Register } from './components/register/register';

// Routes for book management and user authentication
export const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: BookList },
  { path: 'add', component: BookAdd },
  { path: 'delete', component: BookDelete },
  { path: 'update', component: BookUpdate },
  { path: 'login', component: Login },
  { path: 'register', component: Register }
];