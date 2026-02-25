import React, { useState } from 'react';
import { 
  Plus, 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  MapPin,
  TrendingUp,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const Activities = ({ history, setHistory }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const activities = [
    { time: '06:00', icon: '🌅', name: 'Sunrise', category: 'wellness', duration: '30m', color: '#f59e0b' },
    { time: '06:30', icon: '🚿', name: 'Shower', category: 'hygiene', duration: '20m', color: '#3b82f6' },
    { time: '07:00', icon: '🥗', name: 'Breakfast', category: 'food', duration: '30m', color: '#10b981' },
    { time: '07:30', icon: '🚌', name: 'Commute', category: 'travel', duration: '45m', color: '#8b5cf6' },
    { time: '08:00', icon: '💼', name: 'Start Work', category: 'work', duration: '4h', color: '#ef4444' },
    { time: '10:00', icon: '☕', name: 'Coffee Break', category: 'break', duration: '15m', color: '#f97316' },
    { time: '12:00', icon: '🍱', name: 'Lunch', category: 'food', duration: '45m', color: '#14b8a6' },
    { time: '13:00', icon: '🚶', name: 'Walk', category: 'fitness', duration: '20m', color: '#06b6d4' },
    { time: '15:00', icon: '🍵', name: 'Tea Break', category: 'break', duration: '15m', color: '#ec4899' },
    { time: '17:00', icon: '🏋️', name: 'Gym', category: 'fitness', duration: '1h', color: '#22c55e' },
    { time: '18:30', icon: '🍽️', name: 'Dinner', category: 'food', duration: '45m', color: '#f97316' },
    { time: '20:00', icon: '📺', name: 'Relax', category: 'entertainment', duration: '2h', color: '#a855f7' },
    { time: '21:00', icon: '📖', name: 'Reading', category: 'learning', duration: '30m', color: '#3b82f6' },
    { time: '22:00', icon: '😴', name: 'Sleep', category: 'wellness', duration: '8h', color: '#6b7280' },
  ];

  const categories = [
    { id: 'all', name: 'All', icon: '📋', count: activities.length },
    { id: 'work', name: 'Work', icon: '💼', count: 2 },
    { id: 'food', name: 'Food', icon: '🍽️', count: 3 },
    { id: 'fitness', name: 'Fitness', icon: '💪', count: 2 },
    { id: 'wellness', name: 'Wellness', icon: '🧘', count: 2 },
    { id: 'learning', name: 'Learning', icon: '📚', count: 1 },
    { id: 'entertainment', name: 'Entertainment', icon: '🎮', count: 1 },
    { id: 'travel', name: 'Travel', icon: '🚗', count: 1 },
  ];

  const filteredActivities = selectedCategory === 'all' 
    ? activities 
    : activities.filter(a => a.category === selectedCategory);

  const stats = {
    completed: 12,
    total: 18,
    pending: 6,
    success: 85
  };

  const handlePreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setSelectedDate(newDate);
  };

  const handleNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setSelectedDate(newDate);
  };

  return (
    <div className="page">
      {/* Header */}
      <div className="activities-header">
        <div>
          <h1 className="tasks-title">Activities</h1>
          <p className="tasks-subtitle">Track your daily activities and routines</p>
        </div>
        <button 
          className="new-task-btn"
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={20} />
          New Activity
        </button>
      </div>

      {/* Date Selector */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div className="date-selector">
          <button className="date-btn" onClick={handlePreviousDay}>
            <ChevronLeft size={20} />
          </button>
          <span className="date-display">
            {selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
          <button className="date-btn" onClick={handleNextDay}>
            <ChevronRight size={20} />
          </button>
        </div>
        <button className="calendar-btn">
          <Calendar size={20} />
        </button>
      </div>

      {/* Category Chips */}
      <div className="category-chips">
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`category-chip ${selectedCategory === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <span style={{ marginRight: '0.5rem' }}>{cat.icon}</span>
            {cat.name} ({cat.count})
          </button>
        ))}
      </div>

      {/* Activities Grid */}
      <div className="activities-grid">
        {filteredActivities.map((activity, index) => (
          <div key={index} className="activity-schedule-card">
            <div className="activity-time-badge">{activity.time}</div>
            <div className="activity-schedule-icon" style={{ background: `linear-gradient(135deg, ${activity.color}, ${activity.color}dd)` }}>
              {activity.icon}
            </div>
            <h3 className="activity-schedule-title">{activity.name}</h3>
            <div className="activity-schedule-category">
              <MapPin size={14} />
              {activity.category}
            </div>
            <div className="activity-schedule-duration">
              <Clock size={14} />
              {activity.duration}
            </div>
          </div>
        ))}
      </div>

      {/* Activity Stats */}
      <div className="activity-stats-cards">
        <div className="activity-stat-card">
          <div className="stat-circle">
            <CheckCircle size={32} />
          </div>
          <div className="stat-number">{stats.completed}</div>
          <div className="stat-label">Completed</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>
            out of {stats.total}
          </div>
        </div>

        <div className="activity-stat-card">
          <div className="stat-circle">
            <AlertCircle size={32} />
          </div>
          <div className="stat-number">{stats.pending}</div>
          <div className="stat-label">Pending</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>
            remaining
          </div>
        </div>

        <div className="activity-stat-card">
          <div className="stat-circle">
            <TrendingUp size={32} />
          </div>
          <div className="stat-number">{stats.success}%</div>
          <div className="stat-label">Success Rate</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>
            this week
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activities;