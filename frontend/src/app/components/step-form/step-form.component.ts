import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { Step } from '../../models/step';
import { StepService } from '../../steps/step.service';

@Component({
  selector: 'app-step-form',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  providers: [DatePipe],
  template: `
    <div class="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
      <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        {{ isEditMode ? 'Edit Step Entry' : 'Add New Step Entry' }}
      </h2>
      <form (ngSubmit)="onSubmit(stepForm)" #stepForm="ngForm" class="space-y-6">
        <div>
          <label for="date" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Date</label>
          <input type="date" id="date" name="date" [(ngModel)]="stepData.date" required
            class="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
        </div>
        <div>
          <label for="steps" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Steps</label>
          <input type="number" id="steps" name="steps" [(ngModel)]="stepData.steps" required min="1" placeholder="e.g., 10000"
            class="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
        </div>
        <div>
          <label for="note" class="block text-sm font-medium text-slate-700 dark:text-slate-300">Note (Optional)</label>
          <textarea id="note" name="note" [(ngModel)]="stepData.note" rows="3" placeholder="e.g., A nice walk in the evening"
            class="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
        </div>
        <div class="flex items-center justify-end gap-4 pt-2">
          <a routerLink="/tracker/steps" class="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 border border-transparent rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 dark:focus:ring-offset-slate-800">
            Cancel
          </a>
          <button type="submit" [disabled]="isSaving || stepForm.invalid"
            class="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-800 disabled:bg-indigo-400 dark:disabled:bg-indigo-500 disabled:cursor-not-allowed">
            {{ isSaving ? 'Saving...' : (isEditMode ? 'Save Changes' : 'Add Entry') }}
          </button>
        </div>
      </form>
    </div>
  `,
})
export class StepFormComponent implements OnInit {
  isEditMode = false;
  isSaving = false;
  stepId: string | null = null;
  stepData: Partial<Step> = {
    date: this.datePipe.transform(new Date(), 'yyyy-MM-dd') || '',
    steps: undefined,
    note: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private stepService: StepService,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.stepId = this.route.snapshot.paramMap.get('id');
    if (this.stepId) {
      this.isEditMode = true;
      this.loadStepData(this.stepId);
    }
  }

  loadStepData(id: string): void {
    this.stepService.getSteps().subscribe(steps => {
      const stepToEdit = steps.find(s => s._id === id);
      if (stepToEdit) {
        this.stepData = { ...stepToEdit };
      } else {
        this.router.navigate(['/tracker/steps']);
      }
    });
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    this.isSaving = true;
    const submission = this.isEditMode && this.stepId
      ? this.stepService.updateStep(this.stepId, this.stepData)
      : this.stepService.addStep(this.stepData as Omit<Step, '_id'>);

    submission.subscribe({
      next: () => {
        this.router.navigate(['/tracker/steps']);
      },
      error: (err) => {
        alert(err.error.message || 'An error occurred. Please try again.');
        this.isSaving = false;
      },
      complete: () => {
        this.isSaving = false;
      }
    });
  }
}
