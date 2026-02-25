import React from 'react';
import {
  User,
  Mail,
  Settings,
  Bell,
  Moon,
  Sun,
  Download,
  LogOut,
  Award,
  Calendar,
  MapPin,
  Clock,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const Profile = ({ theme, toggleTheme }) => {
  const { user, logout } = useAuth();

  const stats = {
    daysActive: 30,
    totalCheckIns: 145,
    habitsFormed: 12,
    dayStreak: 7,
    totalHours: 187.5,
    achievements: 8
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="page">
      <h1 className="tasks-title" style={{ marginBottom: '2rem' }}>Profile</h1>

      <div className="profile-grid">
        {/* Left Column - Profile Card */}
        <div>
          <div className="profile-card">
            <div className="profile-cover" />
            <div className="profile-avatar">
              {user?.avatar || '👤'}
            </div>
            <h2 className="profile-name">{user?.name || 'User Name'}</h2>
            <p className="profile-email">{user?.email || 'user@example.com'}</p>
            <div className="profile-badge">
              <Award size={16} />
              <span>Premium Member</span>
            </div>
            <div className="profile-stats-small">
              <div className="profile-stat">
                <div className="profile-stat-value">{stats.dayStreak}</div>
                <div className="profile-stat-label">Day Streak</div>
              </div>
              <div className="profile-stat">
                <div className="profile-stat-value">{stats.achievements}</div>
                <div className="profile-stat-label">Achievements</div>
              </div>
              <div className="profile-stat">
                <div className="profile-stat-value">{stats.totalHours}</div>
                <div className="profile-stat-label">Hours</div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="settings-card">
            <h3 className="settings-title">
              <TrendingUp size={20} />
              Quick Stats
            </h3>
            <div className="stats-grid-profile">
              <div className="stat-box">
                <div className="stat-box-value">{stats.daysActive}</div>
                <div className="stat-box-label">Days Active</div>
              </div>
              <div className="stat-box">
                <div className="stat-box-value">{stats.totalCheckIns}</div>
                <div className="stat-box-label">Check-ins</div>
              </div>
              <div className="stat-box">
                <div className="stat-box-value">{stats.habitsFormed}</div>
                <div className="stat-box-label">Habits</div>
              </div>
              <div className="stat-box">
                <div className="stat-box-value">{stats.dayStreak}</div>
                <div className="stat-box-label">Streak</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Settings */}
        <div>
          {/* Preferences */}
          <div className="settings-card">
            <h3 className="settings-title">
              <Settings size={20} />
              Preferences
            </h3>
            
            <div className="settings-item">
              <div className="settings-item-left">
                <div className="settings-icon">
                  {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                </div>
                <div className="settings-info">
                  <h4>Dark Mode</h4>
                  <p>Switch between light and dark theme</p>
                </div>
              </div>
              <label className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={theme === 'dark'} 
                  onChange={toggleTheme}
                />
                <span className="toggle-slider" />
              </label>
            </div>

            <div className="settings-item">
              <div className="settings-item-left">
                <div className="settings-icon">
                  <Bell size={20} />
                </div>
                <div className="settings-info">
                  <h4>Notifications</h4>
                  <p>Receive daily reminders and updates</p>
                </div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-slider" />
              </label>
            </div>

            <div className="settings-item">
              <div className="settings-item-left">
                <div className="settings-icon">
                  <Mail size={20} />
                </div>
                <div className="settings-info">
                  <h4>Email Reports</h4>
                  <p>Get weekly activity reports via email</p>
                </div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" />
                <span className="toggle-slider" />
              </label>
            </div>
          </div>

          {/* Data Management */}
          <div className="settings-card">
            <h3 className="settings-title">
              <Download size={20} />
              Data Management
            </h3>
            
            <div className="settings-item">
              <div className="settings-item-left">
                <div className="settings-icon">
                  <Download size={20} />
                </div>
                <div className="settings-info">
                  <h4>Export Data</h4>
                  <p>Download all your activity data</p>
                </div>
              </div>
              <button className="btn-outline" style={{ padding: '0.5rem 1rem' }}>
                Export
              </button>
            </div>

            <div className="settings-item">
              <div className="settings-item-left">
                <div className="settings-icon">
                  <Calendar size={20} />
                </div>
                <div className="settings-info">
                  <h4>Clear History</h4>
                  <p>Remove all activity records</p>
                </div>
              </div>
              <button className="btn-outline" style={{ padding: '0.5rem 1rem', color: 'var(--danger)' }}>
                Clear
              </button>
            </div>
          </div>

          {/* Account Actions */}
          <div className="settings-card">
            <h3 className="settings-title">
              <User size={20} />
              Account
            </h3>
            
            <div className="settings-item">
              <div className="settings-item-left">
                <div className="settings-icon">
                  <LogOut size={20} />
                </div>
                <div className="settings-info">
                  <h4>Sign Out</h4>
                  <p>Log out of your account</p>
                </div>
              </div>
              <button 
                className="btn-outline" 
                style={{ padding: '0.5rem 1rem', color: 'var(--danger)' }}
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;