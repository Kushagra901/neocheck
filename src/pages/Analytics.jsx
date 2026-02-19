import React from 'react';
import { BarChart3, TrendingUp, Calendar, Award } from 'lucide-react';

const Analytics = ({ history, tasks, habits }) => {
  const totalCheckIns = history.length;
  const uniqueLocations = [...new Set(history.map(h => h.location))].length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const activeHabits = habits.filter(h => h.streak > 0).length;

  const weeklyData = [
    { day: 'Mon', count: 4 },
    { day: 'Tue', count: 6 },
    { day: 'Wed', count: 8 },
    { day: 'Thu', count: 5 },
    { day: 'Fri', count: 7 },
    { day: 'Sat', count: 3 },
    { day: 'Sun', count: 2 },
  ];

  return (
    <div className="page">
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Analytics</h1>

      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card">
          <BarChart3 size={24} style={{ color: 'var(--primary)', marginBottom: '0.5rem' }} />
          <div className="stat-value">{totalCheckIns}</div>
          <div className="stat-label">Total Check-ins</div>
        </div>
        <div className="stat-card">
          <TrendingUp size={24} style={{ color: 'var(--success)', marginBottom: '0.5rem' }} />
          <div className="stat-value">{uniqueLocations}</div>
          <div className="stat-label">Places Visited</div>
        </div>
        <div className="stat-card">
          <Calendar size={24} style={{ color: 'var(--warning)', marginBottom: '0.5rem' }} />
          <div className="stat-value">{completedTasks}</div>
          <div className="stat-label">Tasks Done</div>
        </div>
        <div className="stat-card">
          <Award size={24} style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }} />
          <div className="stat-value">{activeHabits}</div>
          <div className="stat-label">Active Habits</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 className="card-title">Weekly Activity</h2>
        <div style={{ display: 'flex', justifyContent: 'space-around', padding: '1rem 0' }}>
          {weeklyData.map(day => (
            <div key={day.day} style={{ textAlign: 'center' }}>
              <div style={{ 
                height: `${day.count * 20}px`, 
                width: '30px',
                background: 'var(--primary)',
                borderRadius: '4px',
                marginBottom: '0.5rem'
              }} />
              <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>{day.day}</div>
              <div style={{ fontWeight: 600 }}>{day.count}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="card">
          <h2 className="card-title">Top Locations</h2>
          <div style={{ padding: '1rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Home</span>
              <span>12 visits</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Office</span>
              <span>8 visits</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Gym</span>
              <span>5 visits</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Productivity Score</h2>
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--primary)' }}>85%</div>
            <p style={{ color: 'var(--text-light)' }}>You're more productive than 70% of users</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;