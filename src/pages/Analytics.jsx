import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Calendar,
  Award,
  Download,
  Activity,
  MapPin,
  Clock,
  Users,
  Target,
  Zap
} from 'lucide-react';

const Analytics = ({ history, tasks, habits }) => {
  const [timeRange, setTimeRange] = useState('week');

  // Mock data for charts
  const weeklyData = [
    { day: 'Mon', checkIns: 4, tasks: 3, habits: 2 },
    { day: 'Tue', checkIns: 6, tasks: 5, habits: 2 },
    { day: 'Wed', checkIns: 8, tasks: 7, habits: 3 },
    { day: 'Thu', checkIns: 5, tasks: 4, habits: 2 },
    { day: 'Fri', checkIns: 7, tasks: 6, habits: 3 },
    { day: 'Sat', checkIns: 3, tasks: 2, habits: 1 },
    { day: 'Sun', checkIns: 2, tasks: 1, habits: 1 },
  ];

  const locations = [
    { name: 'Home', count: 45, color: '#4361ee' },
    { name: 'Office', count: 32, color: '#06d6a0' },
    { name: 'Gym', count: 18, color: '#ef476f' },
    { name: 'Coffee Shop', count: 12, color: '#ffb703' },
    { name: 'Meeting Room', count: 8, color: '#9d4edd' },
  ];

  const stats = {
    totalCheckIns: 156,
    uniqueLocations: 8,
    completedTasks: 45,
    activeHabits: 4,
    totalHours: 187.5,
    avgProductivity: 78,
    bestDay: 'Wednesday',
    bestTime: '10:00 AM'
  };

  const maxCheckIns = Math.max(...weeklyData.map(d => d.checkIns));

  return (
    <div className="page">
      {/* Header */}
      <div className="analytics-header">
        <div>
          <h1 className="tasks-title">Analytics</h1>
          <p className="tasks-subtitle">Track your progress and insights</p>
        </div>
        <button className="export-btn">
          <Download size={20} />
          Export Report
        </button>
      </div>

      {/* Time Range Tabs */}
      <div className="time-range-tabs">
        <button 
          className={`time-tab ${timeRange === 'week' ? 'active' : ''}`}
          onClick={() => setTimeRange('week')}
        >
          Week
        </button>
        <button 
          className={`time-tab ${timeRange === 'month' ? 'active' : ''}`}
          onClick={() => setTimeRange('month')}
        >
          Month
        </button>
        <button 
          className={`time-tab ${timeRange === 'year' ? 'active' : ''}`}
          onClick={() => setTimeRange('year')}
        >
          Year
        </button>
      </div>

      {/* Stats Overview */}
      <div className="stats-overview">
        <div className="stat-card-large">
          <div className="stat-icon-large">
            <Activity size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-main">{stats.totalCheckIns}</span>
            <span className="stat-secondary">Total Check-ins</span>
          </div>
        </div>

        <div className="stat-card-large">
          <div className="stat-icon-large">
            <MapPin size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-main">{stats.uniqueLocations}</span>
            <span className="stat-secondary">Places Visited</span>
          </div>
        </div>

        <div className="stat-card-large">
          <div className="stat-icon-large">
            <Target size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-main">{stats.completedTasks}</span>
            <span className="stat-secondary">Tasks Done</span>
          </div>
        </div>

        <div className="stat-card-large">
          <div className="stat-icon-large">
            <Award size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-main">{stats.activeHabits}</span>
            <span className="stat-secondary">Active Habits</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        <div className="chart-card">
          <h3 className="chart-title">
            <BarChart3 size={20} />
            Weekly Activity
          </h3>
          <div className="chart-container">
            <div style={{ display: 'flex', height: '250px', alignItems: 'flex-end', gap: '1rem' }}>
              {weeklyData.map(day => (
                <div key={day.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ 
                    height: `${(day.checkIns / maxCheckIns) * 200}px`, 
                    width: '100%',
                    background: 'linear-gradient(180deg, var(--primary), var(--secondary))',
                    borderRadius: 'var(--radius-sm)',
                    minHeight: '4px'
                  }} />
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>{day.day}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{day.checkIns}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">
            <TrendingUp size={20} />
            Top Locations
          </h3>
          <div className="chart-container">
            {locations.map(loc => (
              <div key={loc.name} style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>{loc.name}</span>
                  <span style={{ fontWeight: 600 }}>{loc.count}</span>
                </div>
                <div style={{ height: '8px', background: 'var(--surface-2)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${(loc.count / 50) * 100}%`, 
                    height: '100%', 
                    background: loc.color,
                    borderRadius: '4px'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-header">
            <div className="insight-icon">
              <Clock size={20} />
            </div>
            <h3 className="insight-title">Peak Productivity</h3>
          </div>
          <div style={{ padding: '1rem 0' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>
              {stats.bestTime}
            </div>
            <div style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>
              You're most productive at {stats.bestTime}
            </div>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{stats.bestDay}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Best Day</div>
              </div>
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{stats.avgProductivity}%</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Avg Score</div>
              </div>
            </div>
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-header">
            <div className="insight-icon">
              <Zap size={20} />
            </div>
            <h3 className="insight-title">Productivity Score</h3>
          </div>
          <div className="productivity-score">
            <div className="score-circle">
              <svg width="150" height="150" viewBox="0 0 150 150">
                <circle
                  cx="75"
                  cy="75"
                  r="70"
                  fill="none"
                  stroke="var(--surface-2)"
                  strokeWidth="10"
                />
                <circle
                  cx="75"
                  cy="75"
                  r="70"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="10"
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - stats.avgProductivity / 100)}`}
                  strokeLinecap="round"
                  transform="rotate(-90 75 75)"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4361ee" />
                    <stop offset="100%" stopColor="#4cc9f0" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="score-value">{stats.avgProductivity}%</div>
            </div>
            <div className="score-label">Overall Productivity</div>
            <div className="score-message">
              You're more productive than 78% of users!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;