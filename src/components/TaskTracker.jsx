import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, Plus, Trash2, Calendar, TrendingUp, Award } from 'lucide-react';

const TaskTracker = ({ history }) => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('dailyTasks');
    return saved ? JSON.parse(saved) : [
      // Morning Routine
      { id: 1, name: 'Wake up early', category: 'morning', icon: '🌅', completed: false, time: '06:00', priority: 'high' },
      { id: 2, name: 'Drink water', category: 'morning', icon: '💧', completed: false, time: '06:30', priority: 'high' },
      { id: 3, name: 'Morning exercise', category: 'fitness', icon: '🏃', completed: false, time: '07:00', priority: 'high' },
      { id: 4, name: 'Meditation', category: 'wellness', icon: '🧘', completed: false, time: '07:30', priority: 'medium' },
      { id: 5, name: 'Healthy breakfast', category: 'food', icon: '🥗', completed: false, time: '08:00', priority: 'high' },
      
      // Work Tasks
      { id: 6, name: 'Check emails', category: 'work', icon: '📧', completed: false, time: '09:00', priority: 'high' },
      { id: 7, name: 'Plan daily tasks', category: 'work', icon: '📋', completed: false, time: '09:30', priority: 'high' },
      { id: 8, name: 'Focus work session', category: 'work', icon: '💻', completed: false, time: '10:00', priority: 'high' },
      { id: 9, name: 'Take break', category: 'wellness', icon: '☕', completed: false, time: '11:00', priority: 'medium' },
      { id: 10, name: 'Team meeting', category: 'work', icon: '👥', completed: false, time: '11:30', priority: 'high' },
      
      // Lunch Break
      { id: 11, name: 'Healthy lunch', category: 'food', icon: '🥗', completed: false, time: '13:00', priority: 'high' },
      { id: 12, name: 'Walk outside', category: 'fitness', icon: '🚶', completed: false, time: '14:00', priority: 'medium' },
      
      // Afternoon Tasks
      { id: 13, name: 'Deep work', category: 'work', icon: '🎯', completed: false, time: '15:00', priority: 'high' },
      { id: 14, name: 'Learn something new', category: 'learning', icon: '📚', completed: false, time: '16:00', priority: 'medium' },
      { id: 15, name: 'Organize workspace', category: 'home', icon: '🧹', completed: false, time: '17:00', priority: 'low' },
      
      // Evening Routine
      { id: 16, name: 'Evening workout', category: 'fitness', icon: '💪', completed: false, time: '18:00', priority: 'high' },
      { id: 17, name: 'Family time', category: 'social', icon: '👨‍👩‍👧', completed: false, time: '19:00', priority: 'high' },
      { id: 18, name: 'Healthy dinner', category: 'food', icon: '🍽️', completed: false, time: '20:00', priority: 'high' },
      { id: 19, name: 'Read book', category: 'learning', icon: '📖', completed: false, time: '21:00', priority: 'medium' },
      { id: 20, name: 'Plan tomorrow', category: 'planning', icon: '📝', completed: false, time: '22:00', priority: 'medium' },
      { id: 21, name: 'Screen off', category: 'wellness', icon: '📵', completed: false, time: '22:30', priority: 'high' },
      { id: 22, name: 'Sleep routine', category: 'wellness', icon: '😴', completed: false, time: '23:00', priority: 'high' },
    ];
  });

  const [showAddTask, setShowAddTask] = useState(false);
  const [filter, setFilter] = useState('all'); // all, completed, pending
  const [category, setCategory] = useState('all');
  const [newTask, setNewTask] = useState({
    name: '',
    category: 'work',
    icon: '📌',
    priority: 'medium',
    time: ''
  });

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const completionRate = Math.round((completedTasks / totalTasks) * 100) || 0;

  // Category-wise completion
  const categories = {
    morning: { name: 'Morning', icon: '🌅', color: '#f59e0b', tasks: tasks.filter(t => t.category === 'morning') },
    work: { name: 'Work', icon: '💼', color: '#3b82f6', tasks: tasks.filter(t => t.category === 'work') },
    fitness: { name: 'Fitness', icon: '💪', color: '#10b981', tasks: tasks.filter(t => t.category === 'fitness') },
    wellness: { name: 'Wellness', icon: '🧘', color: '#8b5cf6', tasks: tasks.filter(t => t.category === 'wellness') },
    food: { name: 'Food', icon: '🥗', color: '#ef4444', tasks: tasks.filter(t => t.category === 'food') },
    learning: { name: 'Learning', icon: '📚', color: '#06b6d4', tasks: tasks.filter(t => t.category === 'learning') },
    social: { name: 'Social', icon: '👥', color: '#ec4899', tasks: tasks.filter(t => t.category === 'social') },
    home: { name: 'Home', icon: '🏠', color: '#14b8a6', tasks: tasks.filter(t => t.category === 'home') },
    planning: { name: 'Planning', icon: '📝', color: '#f97316', tasks: tasks.filter(t => t.category === 'planning') },
  };

  // Priority colors
  const priorityColors = {
    high: '#ef4444',
    medium: '#f59e0b',
    low: '#10b981'
  };

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTask.name.trim()) {
      setTasks([...tasks, {
        id: Date.now(),
        ...newTask,
        name: newTask.name.trim(),
        completed: false
      }]);
      setNewTask({
        name: '',
        category: 'work',
        icon: '📌',
        priority: 'medium',
        time: ''
      });
      setShowAddTask(false);
    }
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  }).filter(task => {
    if (category === 'all') return true;
    return task.category === category;
  });

  // Group tasks by time of day
  const morningTasks = filteredTasks.filter(t => t.time && t.time < '12:00');
  const afternoonTasks = filteredTasks.filter(t => t.time && t.time >= '12:00' && t.time < '17:00');
  const eveningTasks = filteredTasks.filter(t => t.time && t.time >= '17:00');

  return (
    <div className="task-tracker">
      {/* Header with Stats */}
      <div className="task-header">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Calendar size={20} className="text-primary" />
          Daily Tasks & Routines
        </h3>
        <div className="flex items-center gap-3">
          <div className="completion-badge" style={{
            background: completionRate === 100 ? 'linear-gradient(135deg, #22c55e, #10b981)' : '#f3f4f6',
            color: completionRate === 100 ? 'white' : '#374151'
          }}>
            <TrendingUp size={14} />
            <span>{completionRate}% Complete</span>
          </div>
          <button
            onClick={() => setShowAddTask(true)}
            className="btn-primary"
            style={{ padding: '0.5rem 1rem' }}
          >
            <Plus size={16} />
            Add Task
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill"
            style={{ 
              width: `${completionRate}%`,
              background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)'
            }}
          />
        </div>
        <div className="progress-stats">
          <span>{completedTasks}/{totalTasks} tasks completed</span>
          {completionRate === 100 && (
            <span className="achievement-badge">
              <Award size={16} />
              Perfect Day! 🏆
            </span>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button
            className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        <select
          className="category-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {Object.entries(categories).map(([key, cat]) => (
            <option key={key} value={key}>
              {cat.icon} {cat.name} ({cat.tasks.filter(t => !t.completed).length})
            </option>
          ))}
        </select>
      </div>

      {/* Add Task Form */}
      {showAddTask && (
        <div className="add-task-form">
          <input
            type="text"
            placeholder="Task name..."
            value={newTask.name}
            onChange={(e) => setNewTask({...newTask, name: e.target.value})}
            className="task-input"
            autoFocus
          />
          <div className="form-row">
            <select
              value={newTask.category}
              onChange={(e) => setNewTask({...newTask, category: e.target.value})}
              className="task-select"
            >
              {Object.entries(categories).map(([key, cat]) => (
                <option key={key} value={key}>{cat.icon} {cat.name}</option>
              ))}
            </select>
            <select
              value={newTask.priority}
              onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
              className="task-select"
            >
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>
          <div className="form-row">
            <input
              type="time"
              value={newTask.time}
              onChange={(e) => setNewTask({...newTask, time: e.target.value})}
              className="task-time-input"
            />
            <input
              type="text"
              placeholder="Icon (emoji)"
              value={newTask.icon}
              onChange={(e) => setNewTask({...newTask, icon: e.target.value})}
              className="task-icon-input"
              maxLength="2"
            />
          </div>
          <div className="form-actions">
            <button onClick={addTask} className="btn-primary">Add Task</button>
            <button onClick={() => setShowAddTask(false)} className="btn-outline">Cancel</button>
          </div>
        </div>
      )}

      {/* Category Progress Cards */}
      <div className="category-cards">
        {Object.entries(categories).map(([key, cat]) => {
          const total = cat.tasks.length;
          const completed = cat.tasks.filter(t => t.completed).length;
          const percentage = total ? Math.round((completed / total) * 100) : 0;
          
          if (total === 0) return null;
          
          return (
            <div key={key} className="category-card" style={{ borderLeftColor: cat.color }}>
              <div className="category-info">
                <span className="category-icon">{cat.icon}</span>
                <span className="category-name">{cat.name}</span>
              </div>
              <div className="category-progress">
                <div className="category-progress-bar">
                  <div 
                    className="category-progress-fill"
                    style={{ width: `${percentage}%`, backgroundColor: cat.color }}
                  />
                </div>
                <span className="category-percentage">{percentage}%</span>
              </div>
              <span className="category-count">{completed}/{total}</span>
            </div>
          );
        })}
      </div>

      {/* Morning Tasks */}
      {morningTasks.length > 0 && (
        <div className="task-time-block">
          <h4 className="time-block-title">🌅 Morning</h4>
          <div className="tasks-list">
            {morningTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={toggleTask} 
                onDelete={deleteTask}
                priorityColors={priorityColors}
              />
            ))}
          </div>
        </div>
      )}

      {/* Afternoon Tasks */}
      {afternoonTasks.length > 0 && (
        <div className="task-time-block">
          <h4 className="time-block-title">☀️ Afternoon</h4>
          <div className="tasks-list">
            {afternoonTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={toggleTask} 
                onDelete={deleteTask}
                priorityColors={priorityColors}
              />
            ))}
          </div>
        </div>
      )}

      {/* Evening Tasks */}
      {eveningTasks.length > 0 && (
        <div className="task-time-block">
          <h4 className="time-block-title">🌙 Evening</h4>
          <div className="tasks-list">
            {eveningTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={toggleTask} 
                onDelete={deleteTask}
                priorityColors={priorityColors}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tasks without time */}
      {filteredTasks.filter(t => !t.time).length > 0 && (
        <div className="task-time-block">
          <h4 className="time-block-title">📋 Other Tasks</h4>
          <div className="tasks-list">
            {filteredTasks.filter(t => !t.time).map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={toggleTask} 
                onDelete={deleteTask}
                priorityColors={priorityColors}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Individual Task Item Component
const TaskItem = ({ task, onToggle, onDelete, priorityColors }) => (
  <div className={`task-item ${task.completed ? 'completed' : ''}`}>
    <div className="task-checkbox" onClick={() => onToggle(task.id)}>
      {task.completed ? (
        <CheckCircle size={20} className="text-success" />
      ) : (
        <Circle size={20} className="text-muted" />
      )}
    </div>
    
    <div className="task-content">
      <div className="task-main">
        <span className="task-icon">{task.icon}</span>
        <span className="task-name">{task.name}</span>
        {task.time && (
          <span className="task-time">⏰ {task.time}</span>
        )}
      </div>
      <div className="task-tags">
        <span className="task-category">{task.icon} {task.category}</span>
        <span className="task-priority" style={{ 
          backgroundColor: priorityColors[task.priority] + '20',
          color: priorityColors[task.priority]
        }}>
          {task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢'} {task.priority}
        </span>
      </div>
    </div>
    
    <button 
      className="task-delete"
      onClick={() => onDelete(task.id)}
      title="Delete task"
    >
      <Trash2 size={16} />
    </button>
  </div>
);

export default TaskTracker;