import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Step } from '../../models/step';
import { StepService } from '../../steps/step.service';
import { StepCardComponent } from '../step-card/step-card.component';
import { Observable, of, forkJoin, map } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../../auth/auth.service';
import { User } from '../../models/user';

interface StepListViewModel {
  steps: Step[];
  user: User | null;
}

@Component({
  selector: 'app-step-list',
  standalone: true,
  imports: [CommonModule, RouterModule, StepCardComponent],
  template: `
    <div class="relative">
      <ng-container *ngIf="vm$ | async as vm; else loadingOrError">
        <div *ngIf="vm.steps.length > 0; else noEntries" class="space-y-4">
          <app-step-card 
            *ngFor="let entry of vm.steps" 
            [entry]="entry" 
            [dailyStepGoal]="vm.user?.dailyStepGoal || 10000"
            (deleted)="handleDelete($event)">
          </app-step-card>
        </div>
        <ng-template #noEntries>
          <div class="text-center py-16 px-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <h2 class="text-xl font-semibold text-slate-700 dark:text-slate-300">No entries yet!</h2>
            <p class="text-slate-500 dark:text-slate-400 mt-2">
              Start tracking your steps by adding your first entry.
            </p>
            <a routerLink="/tracker/add" class="mt-6 inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              Add First Entry
            </a>
          </div>
        </ng-template>
        <a routerLink="/tracker/add" title="Add new step entry" class="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 transition-transform hover:scale-110">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </a>
      </ng-container>

      <ng-template #loadingOrError>
        <div *ngIf="error; else loading" class="text-center py-16 px-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/30 rounded-lg">
          <h2 class="text-xl font-semibold text-red-700 dark:text-red-300">Oops! Something went wrong.</h2>
          <p class="text-red-600 dark:text-red-400 mt-2">{{ error }}</p>
        </div>
        <ng-template #loading>
            <div class="text-center py-16">
                <svg class="animate-spin h-8 w-8 text-indigo-500 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <p class="mt-4 text-slate-500 dark:text-slate-400">Loading your steps...</p>
            </div>
        </ng-template>
      </ng-template>
    </div>
  `,
})
export class StepListComponent implements OnInit {
  vm$!: Observable<StepListViewModel>;
  error: string | null = null;

  constructor(private stepService: StepService, private authService: AuthService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    const steps$ = this.stepService.getSteps();
    const user$ = this.authService.getProfile();

    this.vm$ = forkJoin({ steps: steps$, user: user$ }).pipe(
      catchError(err => {
        this.error = "Failed to fetch data. Please try again later.";
        return of({ steps: [], user: null });
      })
    );
  }

  handleDelete(id: string): void {
    this.stepService.deleteStep(id).subscribe({
      next: () => this.loadData(),
      error: (err) => alert('Failed to delete entry.')
    });
  }
}