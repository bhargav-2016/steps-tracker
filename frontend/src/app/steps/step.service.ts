import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Step } from '../models/step';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StepService {
  private apiUrl = `${environment.apiUrl}/steps`;

  constructor(private http: HttpClient) {}

  getSteps(): Observable<Step[]> {
    return this.http.get<Step[]>(this.apiUrl);
  }

  addStep(stepData: Omit<Step, '_id'>): Observable<Step> {
    return this.http.post<Step>(this.apiUrl, stepData);
  }

  updateStep(id: string, stepData: Partial<Step>): Observable<Step> {
    return this.http.put<Step>(`${this.apiUrl}/${id}`, stepData);
  }

  deleteStep(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
