
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { type User } from '../types';

interface SettingsPageProps {
  user: User | null;
  onUpdateGoal: (newGoal: number) => Promise<void>;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ user, onUpdateGoal }) => {
  const [goal, setGoal] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setGoal(String(user.dailyStepGoal));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newGoal = parseInt(goal, 10);
    if (isNaN(newGoal) || newGoal <= 0) {
      alert('Please enter a valid, positive number for your step goal.');
      return;
    }
    
    setIsSaving(true);
    setSuccessMessage(null);
    try {
      await onUpdateGoal(newGoal);
      setSuccessMessage('Goal updated successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (error) {
      alert('Failed to update goal. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) {
    return (
        <div className="text-center py-16">
            <svg className="animate-spin h-8 w-8 text-indigo-500 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-4 text-slate-500 dark:text-slate-400">Loading settings...</p>
        </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Settings
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={user.email}
            disabled
            className="mt-1 block w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm cursor-not-allowed"
          />
        </div>
        <div>
          <label htmlFor="goal" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Daily Step Goal
          </label>
          <input
            type="number"
            id="goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            required
            min="1"
            placeholder="e.g., 10000"
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        {successMessage && (
            <div className="text-green-600 dark:text-green-400 font-semibold">{successMessage}</div>
        )}

        <div className="flex items-center justify-end gap-4 pt-2">
          <Link to="/steps" className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 border border-transparent rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 dark:focus:ring-offset-slate-800">
            Back to Tracker
          </Link>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-800 disabled:bg-indigo-400 dark:disabled:bg-indigo-500 disabled:cursor-not-allowed"
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};
