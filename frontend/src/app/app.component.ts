import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="min-h-screen font-sans text-slate-800 dark:text-slate-200">
      <div class="container mx-auto max-w-2xl p-4">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
})
export class AppComponent {}
