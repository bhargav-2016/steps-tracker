
export interface StepEntry {
  id: string;
  date: string; // YYYY-MM-DD format
  steps: number;
  note?: string;
}

export interface User {
  id: string;
  email: string;
  dailyStepGoal: number;
}
