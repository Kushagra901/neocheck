import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const DailyActivities = ({ onActivitySelect }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const activities = [
    // Morning Activities
    { time: '06:00', icon: '🌅', name: 'Sunrise', category: 'wellness', color: '#f59e0b' },
    { time: '06:30', icon: '🚿', name: 'Shower', category: 'hygiene', color: '#3b82f6' },
    { time: '07:00', icon: '🥗', name: 'Breakfast', category: 'food', color: '#10b981' },
    { time: '07:30', icon: '🚌', name: 'Commute', category: 'travel', color: '#8b5cf6' },
    { time: '08:00', icon: '💼', name: 'Start Work', category: 'work', color: '#ef4444' },
    
    // Work Activities
    { time: '10:00', icon: '☕', name: 'Coffee Break', category: 'break', color: '#f97316' },
    { time: '12:00', icon: '🍱', name: 'Lunch', category: 'food', color: '#14b8a6' },
    { time: '13:00', icon: '🚶', name: 'Walk', category: 'fitness', color: '#06b6d4' },
    { time: '15:00', icon: '🍵', name: 'Tea Break', category: 'break', color: '#ec4899' },
    
    // Evening Activities
    { time: '17:00', icon: '🏋️', name: 'Gym', category: 'fitness', color: '#22c55e' },
    { time: '18:30', icon: '🍽️', name: 'Dinner', category: 'food', color: '#f97316' },
    { time: '20:00', icon: '📺', name: 'Relax', category: 'entertainment', color: '#a855f7' },
    { time: '21:00', icon: '📖', name: 'Reading', category: 'learning', color: '#3b82f6' },
    { time: '22:00', icon: '😴', name: 'Sleep', category: 'wellness', color: '#6b7280' },
    
    // Weekend Activities
    { time: '09:00', icon: '🧘', name: 'Yoga', category: 'weekend', color: '#8b5cf6' },
    { time: '11:00', icon: '🛒', name: 'Shopping', category: 'weekend', color: '#ec4899' },
    { time: '14:00', icon: '🎬', name: 'Movie', category: 'entertainment', color: '#ef4444' },
    { time: '16:00', icon: '👥', name: 'Friends', category: 'social', color: '#f59e0b' },
  ];

  const categories = [
    { name: 'All', icon: '📋' },
    { name: 'Work', icon: '💼' },
    { name: 'Food', icon: '🍽️' },
    { name: 'Fitness', icon: '💪' },
    { name: 'Wellness', icon: '🧘' },
    { name: 'Social', icon: '👥' },
    { name: 'Learning', icon: '📚' },
    { name: 'Entertainment', icon: '🎮' },
    { name: 'Travel', icon: '🚗' },
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filteredActivities = selectedCategory === 'All' 
    ? activities 
    : activities.filter(a => a.category.toLowerCase() === selectedCategory.toLowerCase());

  const displayedActivities = showAll ? filteredActivities : filteredActivities.slice(0, 8);

  return (
    <div className="daily-activities card">
      <div className="activity-header">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <span className="text-2xl">📅</span>
          Daily Activities
        </h3>
        <div className="date-navigator">
          <button className="icon-btn">
            <ChevronLeft size={18} />
          </button>
          <span className="date-display">
            {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
          <button className="icon-btn">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="category-scroll">
        {categories.map(cat => (
          <button
            key={cat.name}
            className={`category-chip ${selectedCategory === cat.name ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.name)}
          >
            <span>{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Activities Grid */}
      <div className="activities-grid">
        {displayedActivities.map((activity, index) => (
          <button
            key={index}
            className="activity-card"
            onClick={() => onActivitySelect(activity.name)}
            style={{ borderColor: activity.color }}
          >
            <div className="activity-icon" style={{ backgroundColor: activity.color + '20' }}>
              {activity.icon}
            </div>
            <div className="activity-details">
              <span className="activity-name">{activity.name}</span>
              <span className="activity-time">{activity.time}</span>
            </div>
          </button>
        ))}
      </div>

      {filteredActivities.length > 8 && (
        <button 
          className="show-more-btn"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Show Less' : `+${filteredActivities.length - 8} More Activities`}
        </button>
      )}

      {/* Quick Stats */}
      <div className="activity-stats">
        <div className="stat-item">
          <span className="stat-icon">✅</span>
          <span className="stat-value">12/18</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">⏳</span>
          <span className="stat-value">6</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">⭐</span>
          <span className="stat-value">85%</span>
          <span className="stat-label">Success</span>
        </div>
      </div>
    </div>
  );
};

export default DailyActivities;