import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import TrackerRoutes from './TrackerRoutes';

const App: React.FC = () => {
  // Check for a mock auth token in local storage
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    () => localStorage.getItem('authToken') === 'mock-token'
  );

  // Simple effect to listen to storage changes (e.g., from other tabs)
  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(localStorage.getItem('authToken') === 'mock-token');
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleLogin = async (email: string, pass: string) => {
    // In a real app, you'd call an API. Here we just simulate it.
    console.log('Logging in with:', email, pass);
    await new Promise(resolve => setTimeout(resolve, 500));
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.email === email && user.password === pass) {
        localStorage.setItem('authToken', 'mock-token');
        setIsAuthenticated(true);
        return true;
      }
    }
    return false;
  };

  const handleSignup = async (email: string, pass: string) => {
    // Simulate creating a user and then logging them in
    console.log('Signing up with:', email, pass);
    await new Promise(resolve => setTimeout(resolve, 500));
    // Set a default goal on signup
    localStorage.setItem('user', JSON.stringify({ email, password: pass, dailyStepGoal: 10000 }));
    localStorage.setItem('authToken', 'mock-token');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  return (
    <div className="min-h-screen font-sans text-slate-800 dark:text-slate-200">
      <div className="container mx-auto max-w-2xl p-4">
        <HashRouter>
          <Routes>
            {!isAuthenticated ? (
              <>
                <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
                <Route path="/signup" element={<SignupPage onSignup={handleSignup} />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
              </>
            ) : (
              <>
                <Route path="/*" element={<TrackerRoutes onLogout={handleLogout} />} />
              </>
            )}
          </Routes>
        </HashRouter>
      </div>
    </div>
  );
};

export default App;
