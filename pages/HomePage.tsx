
import React from 'react';
import { Link } from 'react-router-dom';
import { type StepEntry, type User } from '../types';
import StepCard from '../components/StepCard';

interface HomePageProps {
  entries: StepEntry[];
  user: User | null;
  onDelete: (id: string) => void;
  loading: boolean;
  error: string | null;
}

const AddIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
);

const LoadingSpinner: React.FC = () => (
    <div className="text-center py-16">
        <svg className="animate-spin h-8 w-8 text-indigo-500 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-slate-500 dark:text-slate-400">Loading your steps...</p>
    </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
    <div className="text-center py-16 px-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/30 rounded-lg">
      <h2 className="text-xl font-semibold text-red-700 dark:text-red-300">Oops! Something went wrong.</h2>
      <p className="text-red-600 dark:text-red-400 mt-2">{message}</p>
    </div>
);

export const HomePage: React.FC<HomePageProps> = ({ entries, user, onDelete, loading, error }) => {
  const renderContent = () => {
    if (loading) {
      return <LoadingSpinner />;
    }

    if (error) {
      return <ErrorDisplay message={error} />;
    }
    
    if (entries.length > 0) {
      return (
        <div className="space-y-4">
          {entries.map(entry => (
            <StepCard key={entry.id} entry={entry} onDelete={onDelete} dailyStepGoal={user?.dailyStepGoal} />
          ))}
        </div>
      );
    }

    return (
      <div className="text-center py-16 px-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300">No entries yet!</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Start tracking your steps by adding your first entry.
        </p>
        <Link
          to="/add"
          className="mt-6 inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 transition-colors"
        >
          <AddIcon className="w-5 h-5" />
          Add First Entry
        </Link>
      </div>
    );
  };

  return (
    <div className="relative">
      {renderContent()}
      {!loading && !error && entries.length > 0 && (
        <Link
          to="/add"
          title="Add new step entry"
          className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 transition-transform hover:scale-110"
        >
          <AddIcon className="w-8 h-8"/>
        </Link>
      )}
    </div>
  );
};
