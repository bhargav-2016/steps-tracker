import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
      <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Settings
      </h2>

      <div *ngIf="isLoading" class="text-center">Loading...</div>
      <div *ngIf="error" class="text-red-500 text-center">{{ error }}</div>
      
      <form *ngIf="!isLoading && user" (ngSubmit)="onSubmit(settingsForm)" #settingsForm="ngForm" class="space-y-6">
        <div>
          <label for="dailyStepGoal" class="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Daily Step Goal
          </label>
          <input
            type="number"
            id="dailyStepGoal"
            name="dailyStepGoal"
            [(ngModel)]="user.dailyStepGoal"
            required
            min="1"
            class="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        <div *ngIf="successMessage" class="text-green-600 dark:text-green-400 font-semibold">{{ successMessage }}</div>

        <div class="flex items-center justify-end gap-4 pt-2">
          <a routerLink="/tracker/steps"
            class="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 border border-transparent rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 dark:focus:ring-offset-slate-800">
            Back to Tracker
          </a>
          <button
            type="submit"
            [disabled]="isSaving || settingsForm.invalid"
            class="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-800 disabled:bg-indigo-400 dark:disabled:bg-indigo-500 disabled:cursor-not-allowed"
          >
            {{ isSaving ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </form>
    </div>
  `
})
export class SettingsPageComponent implements OnInit {
  user: User | null = null;
  isLoading = true;
  isSaving = false;
  error: string | null = null;
  successMessage: string | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getProfile().subscribe({
      next: (user) => {
        this.user = user;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load profile.';
        this.isLoading = false;
      }
    });
  }

  onSubmit(form: NgForm): void {
    if (form.invalid || !this.user) return;
    this.isSaving = true;
    this.error = null;
    this.successMessage = null;

    this.authService.updateProfile({ dailyStepGoal: this.user.dailyStepGoal }).subscribe({
      next: (updatedUser) => {
        this.user = updatedUser;
        this.successMessage = 'Goal updated successfully!';
        setTimeout(() => this.successMessage = null, 3000); // Clear message after 3 seconds
      },
      error: (err) => {
        this.error = 'Failed to update goal. Please try again.';
      },
      complete: () => {
        this.isSaving = false;
      }
    });
  }
}
