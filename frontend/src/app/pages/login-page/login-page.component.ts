import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="flex items-center justify-center min-h-[80vh]">
      <div class="w-full max-w-md">
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm" class="bg-white dark:bg-slate-800 shadow-lg rounded-xl px-8 pt-6 pb-8 mb-4">
          <div class="mb-8 text-center">
            <h1 class="text-3xl font-bold text-slate-900 dark:text-white">
              <span class="text-indigo-500">Steps</span> Tracker
            </h1>
            <p class="text-slate-500 dark:text-slate-400 mt-2">Welcome back! Please log in.</p>
          </div>
          <div *ngIf="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span class="block sm:inline">{{ error }}</span>
          </div>
          <div class="mb-4">
            <label class="block text-slate-700 dark:text-slate-300 text-sm font-bold mb-2" for="email">Email</label>
            <input
              class="shadow-sm appearance-none border rounded-md w-full py-2 px-3 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 leading-tight border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              id="email" type="email" placeholder="you@example.com"
              name="email" [(ngModel)]="email" required email #emailInput="ngModel">
          </div>
          <div class="mb-6">
            <label class="block text-slate-700 dark:text-slate-300 text-sm font-bold mb-2" for="password">Password</label>
            <input
              class="shadow-sm appearance-none border rounded-md w-full py-2 px-3 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 mb-3 leading-tight border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              id="password" type="password" placeholder="******************"
              name="password" [(ngModel)]="password" required #passwordInput="ngModel">
          </div>
          <div class="flex flex-col items-center justify-between gap-4">
            <button
              class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline disabled:bg-indigo-400 dark:disabled:bg-indigo-500"
              type="submit" [disabled]="isLoading || loginForm.invalid">
              {{ isLoading ? 'Logging In...' : 'Log In' }}
            </button>
            <a routerLink="/signup" class="inline-block align-baseline font-bold text-sm text-indigo-500 hover:text-indigo-700">
              Don't have an account? Sign Up
            </a>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class LoginPageComponent {
  email = '';
  password = '';
  isLoading = false;
  error: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    if (!this.email || !this.password) return;
    this.isLoading = true;
    this.error = null;

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.router.navigate(['/tracker']);
      },
      error: (err) => {
        this.error = err.error.message || 'Login failed. Please check your credentials.';
        this.isLoading = false;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}
