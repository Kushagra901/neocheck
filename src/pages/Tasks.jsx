import React, { useState } from 'react';
import { 
  Plus, 
  Check, 
  Clock, 
  Flag, 
  Calendar,
  AlertCircle,
  Filter,
  Search
} from 'lucide-react';
import AddTaskForm from '../components/Forms/AddTaskForm';

const Tasks = ({ tasks, setTasks }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const filteredTasks = tasks
    .filter(task => {
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    })
    .filter(task =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const progress = totalCount ? (completedCount / totalCount) * 100 : 0;

  const priorityColors = {
    high: { bg: 'rgba(239, 71, 111, 0.1)', color: '#ef476f', label: 'High' },
    medium: { bg: 'rgba(255, 183, 3, 0.1)', color: '#ffb703', label: 'Medium' },
    low: { bg: 'rgba(6, 214, 160, 0.1)', color: '#06d6a0', label: 'Low' }
  };

  return (
    <div className="page">
      {/* Header */}
      <div className="tasks-header">
        <div>
          <h1 className="tasks-title">Tasks</h1>
          <p className="tasks-subtitle">Manage your daily tasks and stay organized</p>
        </div>
        <button 
          className="new-task-btn"
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={20} />
          New Task
        </button>
      </div>

      {/* Progress Section */}
      <div className="progress-section">
        <div className="progress-header">
          <span className="progress-title">Today's Progress</span>
          <span className="progress-stats">{completedCount}/{totalCount} tasks completed</span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Search and Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '1rem 1rem 1rem 3rem',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              background: 'var(--surface)',
              color: 'var(--text)'
            }}
          />
        </div>
        <div className="tasks-filters">
          <button 
            className={`task-filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({tasks.length})
          </button>
          <button 
            className={`task-filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active ({tasks.filter(t => !t.completed).length})
          </button>
          <button 
            className={`task-filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed ({tasks.filter(t => t.completed).length})
          </button>
        </div>
      </div>

      {/* Tasks Grid */}
      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3 className="empty-title">No tasks found</h3>
          <p className="empty-text">Get started by creating your first task</p>
          <button 
            className="empty-btn"
            onClick={() => setShowAddModal(true)}
          >
            <Plus size={20} />
            Create your first task
          </button>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map(task => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <div className="task-card-header">
                <div 
                  className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed && <Check size={16} />}
                </div>
                <span className={`task-title ${task.completed ? 'completed' : ''}`}>
                  {task.title}
                </span>
              </div>
              
              {task.description && (
                <div className="task-card-body">
                  <p className="task-description">{task.description}</p>
                </div>
              )}

              <div className="task-card-footer">
                <div className="task-tags">
                  {task.priority && (
                    <span 
                      className="task-tag"
                      style={{
                        background: priorityColors[task.priority]?.bg,
                        color: priorityColors[task.priority]?.color
                      }}
                    >
                      <Flag size={12} style={{ marginRight: '0.25rem' }} />
                      {priorityColors[task.priority]?.label}
                    </span>
                  )}
                  {task.category && (
                    <span className="task-tag" style={{ background: 'var(--surface-2)', color: 'var(--text)' }}>
                      {task.category}
                    </span>
                  )}
                </div>
                
                <div className="task-time">
                  {task.time ? (
                    <>
                      <Clock size={14} />
                      {task.time}
                    </>
                  ) : (
                    <>
                      <Calendar size={14} />
                      No due date
                    </>
                  )}
                </div>
              </div>

              <button 
                className="task-delete"
                onClick={() => deleteTask(task.id)}
              >
                <AlertCircle size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add Task Modal */}
      {showAddModal && (
        <AddTaskForm 
          onClose={() => setShowAddModal(false)}
          onAdd={(task) => {
            setTasks([...tasks, task]);
            setShowAddModal(false);
          }}
        />
      )}
    </div>
  );
};

export default Tasks;