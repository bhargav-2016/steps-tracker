import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { StepFormPage } from './pages/StepFormPage';
import { SettingsPage } from './pages/SettingsPage';
import { type StepEntry, type User } from './types';
import Header from './components/Header';

interface TrackerRoutesProps {
    onLogout: () => void;
}

// Helper to get a date string in YYYY-MM-DD format
const getISODate = (date: Date) => date.toISOString().split('T')[0];

// Mock initial data to simulate a database
const mockInitialData: StepEntry[] = [
  { id: '1', date: getISODate(new Date(Date.now() - 86400000 * 2)), steps: 8500, note: 'Walk in the park' },
  { id: '2', date: getISODate(new Date(Date.now() - 86400000)), steps: 12345, note: 'Morning run' },
  { id: '3', date: getISODate(new Date()), steps: 7890, note: 'Shopping trip' },
  { id: '4', date: getISODate(new Date(Date.now() - 86400000 * 6)), steps: 9200, note: 'Long walk with the dog' },
];

const TrackerRoutes: React.FC<TrackerRoutesProps> = ({ onLogout }) => {
  const [stepEntries, setStepEntries] = useState<StepEntry[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEntries = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const sortedData = [...mockInitialData].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setStepEntries(sortedData);
    };

    const fetchUser = async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const { email, dailyStepGoal } = JSON.parse(storedUser);
        setUser({
          id: 'mock-user-id',
          email,
          dailyStepGoal: dailyStepGoal || 10000,
        });
      }
    };

    const loadData = async () => {
      try {
        setError(null);
        setLoading(true);
        await Promise.all([fetchEntries(), fetchUser()]);
      } catch (e) {
        setError("Failed to fetch data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleUpdateGoal = async (newGoal: number) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    setUser(currentUser => {
      if (!currentUser) return null;
      const updatedUser = { ...currentUser, dailyStepGoal: newGoal };
      
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        localStorage.setItem('user', JSON.stringify({ ...parsedUser, dailyStepGoal: newGoal }));
      }
      
      return updatedUser;
    });
  };

  const addStepEntry = async (entry: Omit<StepEntry, 'id'>) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newEntry: StepEntry = {
      ...entry,
      id: new Date().getTime().toString(),
    };
    setStepEntries(prevEntries => [...prevEntries, newEntry].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const updateStepEntry = async (updatedEntry: StepEntry) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    setStepEntries(prevEntries =>
      prevEntries.map(entry => (entry.id === updatedEntry.id ? updatedEntry : entry))
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    );
  };

  const deleteStepEntry = async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    setStepEntries(prevEntries => prevEntries.filter(entry => entry.id !== id));
  };

  return (
    <>
      <Header entries={stepEntries} user={user} onLogout={onLogout} />
      <main className="mt-6">
        <Routes>
          <Route path="/steps" element={<HomePage entries={stepEntries} user={user} onDelete={deleteStepEntry} loading={loading} error={error} />} />
          <Route path="/add" element={<StepFormPage entries={stepEntries} onSave={addStepEntry} />} />
          <Route path="/edit/:id" element={<StepFormPage entries={stepEntries} onSave={updateStepEntry} />} />
          <Route path="/settings" element={<SettingsPage user={user} onUpdateGoal={handleUpdateGoal} />} />
          <Route path="*" element={<Navigate to="/steps" replace />} />
        </Routes>
      </main>
    </>
  );
};

export default TrackerRoutes;
