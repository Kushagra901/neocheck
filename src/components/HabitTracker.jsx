import React, { useState, useEffect } from 'react';
import { Flame, Award, Target, Calendar, ChevronRight } from 'lucide-react';

const HabitTracker = () => {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Drink Water', icon: '💧', streak: 15, goal: 8, unit: 'glasses', color: '#3b82f6' },
      { id: 2, name: 'Exercise', icon: '💪', streak: 7, goal: 30, unit: 'mins', color: '#10b981' },
      { id: 3, name: 'Meditate', icon: '🧘', streak: 21, goal: 10, unit: 'mins', color: '#8b5cf6' },
      { id: 4, name: 'Read', icon: '📚', streak: 12, goal: 20, unit: 'pages', color: '#f59e0b' },
      { id: 5, name: 'Sleep', icon: '😴', streak: 5, goal: 8, unit: 'hours', color: '#6b7280' },
      { id: 6, name: 'Walk', icon: '🚶', streak: 9, goal: 5000, unit: 'steps', color: '#14b8a6' },
    ];
  });

  const [showAddHabit, setShowAddHabit] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState(0);

  // Generate last 7 days
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d;
  }).reverse();

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const updateHabitProgress = (habitId, increment) => {
    setHabits(habits.map(habit => 
      habit.id === habitId 
        ? { ...habit, streak: increment ? habit.streak + 1 : Math.max(0, habit.streak - 1) }
        : habit
    ));
  };

  const getHabitStatus = (habit, day) => {
    // Random for demo - in real app, this would come from actual data
    const random = Math.random();
    if (random > 0.7) return 'completed';
    if (random > 0.4) return 'partial';
    return 'missed';
  };

  return (
    <div className="habit-tracker card">
      <div className="habit-header">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Flame size={20} className="text-orange-500" />
          Habit Streaks
        </h3>
        <button 
          className="btn-outline"
          onClick={() => setShowAddHabit(true)}
        >
          + Add Habit
        </button>
      </div>

      {/* Weekly Calendar View */}
      <div className="weekly-calendar">
        <div className="week-header">
          {weekDays.map(day => (
            <div key={day} className="week-day">{day}</div>
          ))}
        </div>
        
        {habits.slice(0, 4).map(habit => (
          <div key={habit.id} className="habit-row">
            <div className="habit-info">
              <span className="habit-icon">{habit.icon}</span>
              <span className="habit-name">{habit.name}</span>
              <span className="habit-streak">
                <Flame size={12} className="text-orange-500" />
                {habit.streak}
              </span>
            </div>
            <div className="habit-week-grid">
              {last7Days.map((day, i) => {
                const status = getHabitStatus(habit, day);
                return (
                  <div
                    key={i}
                    className={`habit-day ${status}`}
                    title={`${day.toLocaleDateString()}: ${status}`}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Habit Cards */}
      <div className="habit-cards">
        {habits.map(habit => {
          const progress = Math.min(100, (habit.streak / habit.goal) * 100);
          
          return (
            <div key={habit.id} className="habit-card" style={{ borderColor: habit.color }}>
              <div className="habit-card-header">
                <div className="habit-card-icon" style={{ backgroundColor: habit.color + '20' }}>
                  {habit.icon}
                </div>
                <div className="habit-card-info">
                  <h4>{habit.name}</h4>
                  <p>Goal: {habit.goal} {habit.unit}</p>
                </div>
                <div className="habit-card-streak">
                  <Flame size={16} className="text-orange-500" />
                  <span>{habit.streak} days</span>
                </div>
              </div>
              
              <div className="habit-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${progress}%`,
                      backgroundColor: habit.color
                    }}
                  />
                </div>
                <span className="progress-text">{Math.round(progress)}%</span>
              </div>

              <div className="habit-actions">
                <button 
                  className="btn-outline" 
                  onClick={() => updateHabitProgress(habit.id, false)}
                  style={{ padding: '0.25rem 0.5rem' }}
                >
                  -1
                </button>
                <button 
                  className="btn-primary"
                  onClick={() => updateHabitProgress(habit.id, true)}
                  style={{ padding: '0.25rem 0.5rem' }}
                >
                  +1
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievements */}
      <div className="achievements-section">
        <h4 className="achievements-title">
          <Award size={16} />
          Recent Achievements
        </h4>
        <div className="achievements-grid">
          <div className="achievement-badge">
            <span className="badge-icon">🔥</span>
            <span className="badge-label">7 Day Streak</span>
          </div>
          <div className="achievement-badge">
            <span className="badge-icon">💪</span>
            <span className="badge-label">Early Riser</span>
          </div>
          <div className="achievement-badge">
            <span className="badge-icon">📚</span>
            <span className="badge-label">Bookworm</span>
          </div>
          <div className="achievement-badge">
            <span className="badge-icon">🏃</span>
            <span className="badge-label">Marathoner</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HabitTracker;