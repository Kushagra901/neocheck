import React from 'react';
import { User, Settings, Bell, Moon, Sun } from 'lucide-react';

const Profile = ({ theme, toggleTheme }) => {
  return (
    <div className="page">
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Profile</h1>

      <div style={{ display: 'grid', gap: '1rem' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              color: 'white'
            }}>
              👤
            </div>
            <div>
              <h2 style={{ marginBottom: '0.25rem' }}>User Name</h2>
              <p style={{ color: 'var(--text-light)' }}>user@example.com</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Preferences</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                <span>Dark Mode</span>
              </div>
              <button className={theme === 'dark' ? 'btn-primary' : 'btn-outline'} onClick={toggleTheme}>
                {theme === 'dark' ? 'Disable' : 'Enable'}
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Bell size={20} />
                <span>Notifications</span>
              </div>
              <button className="btn-outline">Configure</button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Settings size={20} />
                <span>Export Data</span>
              </div>
              <button className="btn-outline">Download</button>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Account Statistics</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>30</div>
              <div style={{ color: 'var(--text-light)' }}>Days Active</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>145</div>
              <div style={{ color: 'var(--text-light)' }}>Total Check-ins</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>12</div>
              <div style={{ color: 'var(--text-light)' }}>Habits Formed</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>7</div>
              <div style={{ color: 'var(--text-light)' }}>Day Streak</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;