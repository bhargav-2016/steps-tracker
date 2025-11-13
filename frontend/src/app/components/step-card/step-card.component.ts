import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Step } from '../../models/step';

@Component({
  selector: 'app-step-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [DatePipe],
  template: `
    <div *ngIf="entry" class="bg-white dark:bg-slate-800 rounded-lg shadow-md p-5 transition-shadow hover:shadow-lg">
      <div class="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
        <div>
          <p class="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            {{ entry.date | date:'fullDate':'UTC' }}
          </p>
          <p class="text-3xl font-bold text-slate-800 dark:text-white mt-1">
            {{ entry.steps | number }}
            <span class="text-lg font-normal text-slate-500 dark:text-slate-400 ml-1">steps</span>
          </p>
          <p *ngIf="entry.note" class="text-slate-600 dark:text-slate-300 mt-2 italic">“{{ entry.note }}”</p>
        </div>
        <div class="flex items-center gap-2 self-end sm:self-start">
          <a [routerLink]="['/tracker/edit', entry._id]" class="p-2 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" aria-label="Edit entry">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
          </a>
          <button (click)="onDelete()" class="p-2 text-slate-500 hover:text-red-600 dark:hover:text-red-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" aria-label="Delete entry">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
      <!-- Progress Bar -->
      <div class="mt-4">
          <div class="flex justify-between mb-1">
              <span class="text-sm font-medium text-slate-600 dark:text-slate-400">
                Daily Goal: {{ dailyStepGoal | number }}
              </span>
              <span class="text-sm font-medium" [ngClass]="goalAchieved ? 'text-green-600 dark:text-green-400' : 'text-slate-600 dark:text-slate-400'">
                {{ progressPercentage | number:'1.0-0' }}%
              </span>
          </div>
          <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
              <div class="h-2.5 rounded-full" 
                  [ngClass]="goalAchieved ? 'bg-green-500' : 'bg-indigo-600'"
                  [style.width.%]="progressPercentage">
              </div>
          </div>
      </div>
    </div>
  `,
})
export class StepCardComponent implements OnChanges {
  @Input() entry!: Step;
  @Input() dailyStepGoal: number = 10000;
  @Output() deleted = new EventEmitter<string>();

  progressPercentage: number = 0;
  goalAchieved: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['entry'] || changes['dailyStepGoal']) {
      this.updateProgress();
    }
  }

  updateProgress(): void {
    if (!this.entry || this.dailyStepGoal <= 0) {
      this.progressPercentage = 0;
      return;
    }
    const percentage = (this.entry.steps / this.dailyStepGoal) * 100;
    this.progressPercentage = Math.min(percentage, 100);
    this.goalAchieved = this.entry.steps >= this.dailyStepGoal;
  }

  onDelete() {
    if (confirm('Are you sure you want to delete this entry?')) {
      this.deleted.emit(this.entry._id);
    }
  }
}