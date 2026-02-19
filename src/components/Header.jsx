import React from 'react';
import ThemeToggle from './ThemeToggle';
import { Bell } from 'lucide-react';

const Header = ({ theme, toggleTheme }) => {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="flex items-center">
          <span className="logo">NEOCHECK</span>
          <span className="badge">v2.0</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="btn-outline" style={{ padding: '0.5rem' }}>
            <Bell size={18} />
          </button>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </header>
  );
};

export default Header;