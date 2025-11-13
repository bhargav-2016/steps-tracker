
import React from 'react';
import { Link } from 'react-router-dom';
import { type StepEntry } from '../types';

interface StepCardProps {
  entry: StepEntry;
  onDelete: (id: string) => void;
  dailyStepGoal?: number;
}

const EditIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
    </svg>
);

const TrashIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
);

const StepCard: React.FC<StepCardProps> = ({ entry, onDelete, dailyStepGoal = 10000 }) => {
  const formattedDate = new Date(entry.date);
  // Add 12 hours to avoid timezone issues when formatting
  formattedDate.setHours(12);
  const dateString = formattedDate.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const progress = dailyStepGoal > 0 ? Math.min((entry.steps / dailyStepGoal) * 100, 100) : 0;
  const goalAchieved = entry.steps >= dailyStepGoal;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-5 transition-shadow hover:shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
        <div>
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{dateString}</p>
          <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">
            {entry.steps.toLocaleString()}
            <span className="text-lg font-normal text-slate-500 dark:text-slate-400 ml-1">steps</span>
          </p>
          {entry.note && (
            <p className="text-slate-600 dark:text-slate-300 mt-2 italic">“{entry.note}”</p>
          )}
        </div>
        <div className="flex items-center gap-2 self-end sm:self-start">
          <Link
            to={`/edit/${entry.id}`}
            className="p-2 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Edit entry"
          >
            <EditIcon className="w-5 h-5"/>
          </Link>
          <button
            onClick={() => onDelete(entry.id)}
            className="p-2 text-slate-500 hover:text-red-600 dark:hover:text-red-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Delete entry"
          >
            <TrashIcon className="w-5 h-5"/>
          </button>
        </div>
      </div>
      
      <div className="mt-4">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
            Daily Goal: {dailyStepGoal.toLocaleString()}
          </span>
          <span className={`text-sm font-medium ${goalAchieved ? 'text-green-600 dark:text-green-400' : 'text-slate-600 dark:text-slate-400'}`}>
            {progress.toFixed(0)}%
          </span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
          <div 
            className={`h-2.5 rounded-full ${goalAchieved ? 'bg-green-500' : 'bg-indigo-600'}`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

    </div>
  );
};

export default StepCard;
