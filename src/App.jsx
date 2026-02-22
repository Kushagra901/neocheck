import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import PrivateRoute from './components/Auth/PrivateRoute.jsx';
import PublicRoute from './components/Auth/PublicRoute.jsx';
import useLocalStorage from './hooks/useLocalStorage.js';
import Sidebar from './components/Layout/Sidebar.jsx';
import MobileNav from './components/Layout/MobileNav.jsx';
import LoadingSpinner from './components/Common/LoadingSpinner.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import { initializeDemoData } from './utils/demoData.js';
import './App.css';
import './index.css';

// Lazy load pages for better performance
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const Tasks = lazy(() => import('./pages/Tasks.jsx'));
const Activities = lazy(() => import('./pages/Activities.jsx'));
const Habits = lazy(() => import('./pages/Habits.jsx'));
const Analytics = lazy(() => import('./pages/Analytics.jsx'));
const Profile = lazy(() => import('./pages/Profile.jsx'));

function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [history, setHistory] = useLocalStorage('checkInHistory', []);
  const [currentStatus, setCurrentStatus] = useLocalStorage('currentStatus', null);
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [habits, setHabits] = useLocalStorage('habits', []);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstall, setShowInstall] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize demo data on app start
  useEffect(() => {
    initializeDemoData();
    setIsInitialized(true);
  }, []);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  // Clear any existing sessions on app start (to force login)
  useEffect(() => {
    // Uncomment the line below if you want to force logout on every app start
    // localStorage.removeItem('user');
    // localStorage.removeItem('auth_token');
    // localStorage.removeItem('rememberedUser');
  }, []);

  // PWA Install Prompt
  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstall(true);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', () => {});
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowInstall(false);
    }
    setDeferredPrompt(null);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  if (!isInitialized) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'var(--surface)',
                color: 'var(--text)',
                border: '1px solid var(--border)'
              },
              success: {
                icon: '✅',
                style: {
                  borderColor: 'var(--success)',
                }
              },
              error: {
                icon: '❌',
                style: {
                  borderColor: 'var(--danger)',
                }
              }
            }}
          />

          {/* PWA Install Button */}
          {showInstall && (
            <button 
              className="btn btn-primary install-btn"
              onClick={handleInstallClick}
            >
              📱 Install App
            </button>
          )}

          <Routes>
            {/* PUBLIC ROUTES - ALWAYS FIRST */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            
            <Route path="/login" element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } />
            
            <Route path="/register" element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } />
            
            <Route path="/forgot-password" element={
              <PublicRoute>
                <ForgotPassword />
              </PublicRoute>
            } />

            {/* PRIVATE ROUTES - ONLY AFTER LOGIN */}
            <Route path="/dashboard" element={
              <PrivateRoute>
                <DashboardLayout
                  sidebarOpen={sidebarOpen}
                  setSidebarOpen={setSidebarOpen}
                  theme={theme}
                  toggleTheme={toggleTheme}
                  history={history}
                  currentStatus={currentStatus}
                  setCurrentStatus={setCurrentStatus}
                  setHistory={setHistory}
                  tasks={tasks}
                  setTasks={setTasks}
                  habits={habits}
                  setHabits={setHabits}
                />
              </PrivateRoute>
            } />
            
            <Route path="/tasks" element={
              <PrivateRoute>
                <DashboardLayout
                  sidebarOpen={sidebarOpen}
                  setSidebarOpen={setSidebarOpen}
                  theme={theme}
                  toggleTheme={toggleTheme}
                  history={history}
                  currentStatus={currentStatus}
                  setCurrentStatus={setCurrentStatus}
                  setHistory={setHistory}
                  tasks={tasks}
                  setTasks={setTasks}
                  habits={habits}
                  setHabits={setHabits}
                  page="tasks"
                />
              </PrivateRoute>
            } />
            
            <Route path="/activities" element={
              <PrivateRoute>
                <DashboardLayout
                  sidebarOpen={sidebarOpen}
                  setSidebarOpen={setSidebarOpen}
                  theme={theme}
                  toggleTheme={toggleTheme}
                  history={history}
                  currentStatus={currentStatus}
                  setCurrentStatus={setCurrentStatus}
                  setHistory={setHistory}
                  tasks={tasks}
                  setTasks={setTasks}
                  habits={habits}
                  setHabits={setHabits}
                  page="activities"
                />
              </PrivateRoute>
            } />
            
            <Route path="/habits" element={
              <PrivateRoute>
                <DashboardLayout
                  sidebarOpen={sidebarOpen}
                  setSidebarOpen={setSidebarOpen}
                  theme={theme}
                  toggleTheme={toggleTheme}
                  history={history}
                  currentStatus={currentStatus}
                  setCurrentStatus={setCurrentStatus}
                  setHistory={setHistory}
                  tasks={tasks}
                  setTasks={setTasks}
                  habits={habits}
                  setHabits={setHabits}
                  page="habits"
                />
              </PrivateRoute>
            } />
            
            <Route path="/analytics" element={
              <PrivateRoute>
                <DashboardLayout
                  sidebarOpen={sidebarOpen}
                  setSidebarOpen={setSidebarOpen}
                  theme={theme}
                  toggleTheme={toggleTheme}
                  history={history}
                  currentStatus={currentStatus}
                  setCurrentStatus={setCurrentStatus}
                  setHistory={setHistory}
                  tasks={tasks}
                  setTasks={setTasks}
                  habits={habits}
                  setHabits={setHabits}
                  page="analytics"
                />
              </PrivateRoute>
            } />
            
            <Route path="/profile" element={
              <PrivateRoute>
                <DashboardLayout
                  sidebarOpen={sidebarOpen}
                  setSidebarOpen={setSidebarOpen}
                  theme={theme}
                  toggleTheme={toggleTheme}
                  history={history}
                  currentStatus={currentStatus}
                  setCurrentStatus={setCurrentStatus}
                  setHistory={setHistory}
                  tasks={tasks}
                  setTasks={setTasks}
                  habits={habits}
                  setHabits={setHabits}
                  page="profile"
                />
              </PrivateRoute>
            } />

            {/* Catch all - redirect to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

// Dashboard Layout Component
const DashboardLayout = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  theme, 
  toggleTheme,
  history,
  currentStatus,
  setCurrentStatus,
  setHistory,
  tasks,
  setTasks,
  habits,
  setHabits,
  page
}) => {
  return (
    <div className="app-layout">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <div className="main-content">
        <MobileNav onMenuClick={() => setSidebarOpen(true)} />
        <div className="page-container">
          <Suspense fallback={<LoadingSpinner />}>
            {page === 'tasks' ? (
              <Tasks tasks={tasks} setTasks={setTasks} />
            ) : page === 'activities' ? (
              <Activities history={history} setHistory={setHistory} />
            ) : page === 'habits' ? (
              <Habits habits={habits} setHabits={setHabits} />
            ) : page === 'analytics' ? (
              <Analytics history={history} tasks={tasks} habits={habits} />
            ) : page === 'profile' ? (
              <Profile theme={theme} toggleTheme={toggleTheme} />
            ) : (
              <Dashboard 
                history={history}
                currentStatus={currentStatus}
                setCurrentStatus={setCurrentStatus}
                setHistory={setHistory}
              />
            )}
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default App;