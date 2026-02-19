import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import useLocalStorage from './hooks/useLocalStorage';
import Sidebar from './components/Layout/Sidebar.jsx';
import MobileNav from './components/Layout/MobileNav.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Tasks from './pages/Tasks.jsx';
import Activities from './pages/Activities.jsx';
import Habits from './pages/Habits.jsx';
import Analytics from './pages/Analytics.jsx';
import Profile from './pages/Profile.jsx';
import './App.css';
import './index.css';

// ... rest of your App.jsx code

function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [history, setHistory] = useLocalStorage('checkInHistory', []);
  const [currentStatus, setCurrentStatus] = useLocalStorage('currentStatus', null);
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [habits, setHabits] = useLocalStorage('habits', []);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <Router>
      <div className="app">
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)}
          theme={theme}
          toggleTheme={toggleTheme}
        />
        
        <div className="main-content">
          <MobileNav onMenuClick={() => setSidebarOpen(true)} />
          
          <div className="page-container">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={
                <Dashboard 
                  history={history}
                  currentStatus={currentStatus}
                  setCurrentStatus={setCurrentStatus}
                  setHistory={setHistory}
                />
              } />
              <Route path="/tasks" element={
                <Tasks 
                  tasks={tasks}
                  setTasks={setTasks}
                />
              } />
              <Route path="/activities" element={
                <Activities 
                  history={history}
                  setHistory={setHistory}
                />
              } />
              <Route path="/habits" element={
                <Habits 
                  habits={habits}
                  setHabits={setHabits}
                />
              } />
              <Route path="/analytics" element={
                <Analytics 
                  history={history}
                  tasks={tasks}
                  habits={habits}
                />
              } />
              <Route path="/profile" element={
                <Profile 
                  theme={theme}
                  toggleTheme={toggleTheme}
                />
              } />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;