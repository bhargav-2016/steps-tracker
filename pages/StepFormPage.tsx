
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { type StepEntry } from '../types';

interface StepFormPageProps {
  entries: StepEntry[];
  onSave: (entry: StepEntry | Omit<StepEntry, 'id'>) => Promise<void>;
}

export const StepFormPage: React.FC<StepFormPageProps> = ({ entries, onSave }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [steps, setSteps] = useState('');
  const [note, setNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  
  useEffect(() => {
    if (isEditMode && id) {
      const entryToEdit = entries.find(e => e.id === id);
      if (entryToEdit) {
        setDate(entryToEdit.date);
        setSteps(String(entryToEdit.steps));
        setNote(entryToEdit.note || '');
      } else {
        // If entry not found, redirect to home
        navigate('/steps');
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEditMode, entries, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const stepCount = parseInt(steps, 10);
    if (!date || isNaN(stepCount) || stepCount <= 0) {
      alert('Please fill in a valid date and step count.');
      return;
    }

    setIsSaving(true);
    try {
      const entryData = {
        date,
        steps: stepCount,
        note,
      };
      
      if (isEditMode && id) {
        await onSave({ ...entryData, id });
      } else {
        await onSave(entryData);
      }
      
      navigate('/steps');
    } catch (error) {
        console.error("Failed to save entry", error);
        alert("There was an error saving the entry. Please try again.");
        setIsSaving(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        {isEditMode ? 'Edit Step Entry' : 'Add New Step Entry'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="steps" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Steps
          </label>
          <input
            type="number"
            id="steps"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            placeholder="e.g., 10000"
            required
            min="1"
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="note" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Note (Optional)
          </label>
          <textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="e.g., A nice walk in the evening"
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div className="flex items-center justify-end gap-4 pt-2">
          <Link
            to="/steps"
            className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 border border-transparent rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 dark:focus:ring-offset-slate-800"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-800 disabled:bg-indigo-400 dark:disabled:bg-indigo-500 disabled:cursor-not-allowed"
          >
            {isSaving ? 'Saving...' : (isEditMode ? 'Save Changes' : 'Add Entry')}
          </button>
        </div>
      </form>
    </div>
  );
};
