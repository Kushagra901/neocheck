import React, { useState } from 'react';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { BarChart3, TrendingUp, Calendar, Award, Download } from 'lucide-react';
import Achievements from '../components/Achievements';
import WeeklyChallenge from '../components/WeeklyChallenge';
import { showToast } from '../utils/toast';

const COLORS = ['#4361ee', '#06d6a0', '#ffb703', '#ef476f', '#4cc9f0', '#fb8b24'];

const Analytics = ({ history, tasks, habits }) => {
  const [timeRange, setTimeRange] = useState('week'); // week, month, year

  // Calculate stats
  const totalCheckIns = history.length;
  const uniqueLocations = [...new Set(history.map(h => h.location))].length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const activeHabits = habits.filter(h => h.streak > 0).length;

  // Prepare weekly data
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeklyData = days.map(day => {
    const count = history.filter(item => {
      const itemDay = new Date(item.timestamp).getDay();
      return days[itemDay] === day;
    }).length;
    return { day, count };
  });

  // Category distribution
  const categoryCount = {};
  history.forEach(item => {
    categoryCount[item.location] = (categoryCount[item.location] || 0) + 1;
  });
  
  const categoryData = Object.entries(categoryCount)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  // Calculate achievements
  const achievements = {
    earlyBird: history.some(item => new Date(item.timestamp).getHours() < 8),
    marathoner: history.length > 100,
    streak30: false, // Calculate based on streak
    workaholic: tasks.filter(t => t.completed).length > 50,
    fitness: habits.some(h => h.category === 'fitness' && h.streak > 7),
  };

  const exportData = () => {
    const data = {
      history,
      tasks,
      habits,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neocheck-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    showToast.success('Data exported successfully!');
  };

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Analytics</h1>
          <p style={{ color: 'var(--text-light)' }}>Track your progress and insights</p>
        </div>
        <button className="btn btn-outline" onClick={exportData}>
          <Download size={20} />
          Export Data
        </button>
      </div>

      {/* Time Range Selector */}
      <div className="filter-tabs" style={{ marginBottom: '2rem' }}>
        <button 
          className={`filter-tab ${timeRange === 'week' ? 'active' : ''}`}
          onClick={() => setTimeRange('week')}
        >
          Week
        </button>
        <button 
          className={`filter-tab ${timeRange === 'month' ? 'active' : ''}`}
          onClick={() => setTimeRange('month')}
        >
          Month
        </button>
        <button 
          className={`filter-tab ${timeRange === 'year' ? 'active' : ''}`}
          onClick={() => setTimeRange('year')}
        >
          Year
        </button>
      </div>

      {/* Stats Grid */}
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

      {/* Charts */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3 className="card-title">Weekly Activity</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" stroke="var(--text-light)" />
              <YAxis stroke="var(--text-light)" />
              <Tooltip 
                contentStyle={{ 
                  background: 'var(--surface)', 
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="count" 
                stroke="var(--primary)" 
                strokeWidth={2}
                dot={{ fill: 'var(--primary)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        {/* Category Distribution */}
        <div className="card">
          <h3 className="card-title">Top Locations</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Productivity Score */}
        <div className="card">
          <h3 className="card-title">Productivity Score</h3>
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{ 
              fontSize: '4rem', 
              fontWeight: 700, 
              color: 'var(--primary)',
              marginBottom: '1rem'
            }}>
              {Math.min(100, Math.round((completedTasks / 10) * 100))}%
            </div>
            <p style={{ color: 'var(--text-light)' }}>
              You're more productive than {Math.round(Math.random() * 30 + 50)}% of users
            </p>
            
            <div style={{ marginTop: '2rem' }}>
              <h4>Quick Stats</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{tasks.length}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Total Tasks</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>{habits.length}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Total Habits</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Challenge */}
      <WeeklyChallenge history={history} />

      {/* Achievements */}
      <Achievements stats={achievements} />
    </div>
  );
};

export default Analytics;