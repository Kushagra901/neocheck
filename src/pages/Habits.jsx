import React, { useState } from 'react';
import { 
  Plus, 
  Flame, 
  Award, 
  Target,
  TrendingUp,
  Calendar,
  CheckCircle,
  XCircle
} from 'lucide-react';

const Habits = ({ habits, setHabits }) => {
  const [showAddModal, setShowAddModal] = useState(false);

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const habitData = [
    { 
      id: 1, 
      name: 'Drink Water', 
      icon: '💧', 
      color: '#3b82f6',
      streak: 15,
      goal: 8,
      unit: 'glasses',
      progress: 75,
      days: ['completed', 'completed', 'completed', 'completed', 'partial', 'completed', 'missed']
    },
    { 
      id: 2, 
      name: 'Exercise', 
      icon: '💪', 
      color: '#ef476f',
      streak: 7,
      goal: 30,
      unit: 'mins',
      progress: 60,
      days: ['completed', 'completed', 'missed', 'completed', 'completed', 'partial', 'completed']
    },
    { 
      id: 3, 
      name: 'Meditate', 
      icon: '🧘', 
      color: '#9d4edd',
      streak: 21,
      goal: 10,
      unit: 'mins',
      progress: 90,
      days: ['completed', 'completed', 'completed', 'completed', 'completed', 'completed', 'completed']
    },
    { 
      id: 4, 
      name: 'Read', 
      icon: '📚', 
      color: '#f59e0b',
      streak: 12,
      goal: 20,
      unit: 'pages',
      progress: 45,
      days: ['completed', 'partial', 'completed', 'missed', 'completed', 'completed', 'partial']
    },
  ];

  const achievements = [
    { id: 1, name: '7 Day Streak', icon: '🔥', unlocked: true, desc: '7 days in a row' },
    { id: 2, name: 'Early Riser', icon: '🌅', unlocked: true, desc: 'Check in before 8am' },
    { id: 3, name: 'Bookworm', icon: '📖', unlocked: false, desc: 'Read 10 books' },
    { id: 4, name: 'Marathoner', icon: '🏃', unlocked: false, desc: '100 hours of exercise' },
    { id: 5, name: 'Consistency King', icon: '👑', unlocked: true, desc: '30 day streak' },
    { id: 6, name: 'Zen Master', icon: '🧘', unlocked: false, desc: '30 days meditation' },
  ];

  const getDayStatus = (status) => {
    switch(status) {
      case 'completed': return 'completed';
      case 'partial': return 'partial';
      default: return 'missed';
    }
  };

  return (
    <div className="page">
      {/* Header */}
      <div className="habits-header">
        <div>
          <h1 className="tasks-title">Habits</h1>
          <p className="tasks-subtitle">Build better habits, track your streaks</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="streak-badge">
            <Flame size={20} />
            <span>15 Day Streak</span>
          </div>
          <button 
            className="new-task-btn"
            onClick={() => setShowAddModal(true)}
          >
            <Plus size={20} />
            New Habit
          </button>
        </div>
      </div>

      {/* Weekly Calendar */}
      <div className="week-calendar">
        <div className="week-header">
          <div className="week-day">Habit</div>
          {weekDays.map(day => (
            <div key={day} className="week-day">{day}</div>
          ))}
        </div>

        {habitData.map(habit => (
          <div key={habit.id} className="habit-row">
            <div className="habit-info">
              <div className="habit-icon" style={{ background: `linear-gradient(135deg, ${habit.color}, ${habit.color}dd)` }}>
                {habit.icon}
              </div>
              <span className="habit-name">{habit.name}</span>
            </div>
            {habit.days.map((status, index) => (
              <div
                key={index}
                className={`habit-cell ${getDayStatus(status)}`}
                title={`${weekDays[index]}: ${status}`}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Habits Progress Grid */}
      <div className="habits-grid">
        {habitData.map(habit => (
          <div key={habit.id} className="habit-progress-card">
            <div className="habit-card-header">
              <div className="habit-card-icon" style={{ background: `linear-gradient(135deg, ${habit.color}, ${habit.color}dd)` }}>
                {habit.icon}
              </div>
              <div className="habit-card-info">
                <h3 className="habit-card-name">{habit.name}</h3>
                <p className="habit-card-goal">Goal: {habit.goal} {habit.unit}/day</p>
              </div>
              <div className="habit-card-streak">
                <Flame size={16} />
                {habit.streak}
              </div>
            </div>

            <div className="habit-progress-bar">
              <div className="habit-progress-fill" style={{ width: `${habit.progress}%` }} />
            </div>

            <div className="habit-stats">
              <div className="habit-stat">
                <div className="habit-stat-value">{habit.progress}%</div>
                <div className="habit-stat-label">Completion</div>
              </div>
              <div className="habit-stat">
                <div className="habit-stat-value">{habit.streak}</div>
                <div className="habit-stat-label">Streak</div>
              </div>
              <div className="habit-stat">
                <div className="habit-stat-value">
                  {habit.days.filter(d => d === 'completed').length}/7
                </div>
                <div className="habit-stat-label">This Week</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Achievements Section */}
      <div className="achievements-section">
        <h3 className="achievements-title">
          <Award size={20} />
          Recent Achievements
        </h3>
        <div className="achievements-grid">
          {achievements.map(achievement => (
            <div 
              key={achievement.id} 
              className={`achievement-card ${achievement.unlocked ? 'unlocked' : ''}`}
            >
              <div className="achievement-icon">{achievement.icon}</div>
              <div className="achievement-name">{achievement.name}</div>
              <div className="achievement-desc">{achievement.desc}</div>
              {!achievement.unlocked && (
                <div className="achievement-locked">
                  <XCircle size={24} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Habits;