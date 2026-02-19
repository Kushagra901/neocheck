import React, { useState } from 'react';
import { Plus, Check, Clock, Flag } from 'lucide-react';
import AddTaskForm from '../components/Forms/AddTaskForm';

const Tasks = ({ tasks, setTasks }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState('all');

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const progress = totalCount ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="page">
      {/* Header */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Tasks</h1>
            <p style={{ color: 'var(--text-light)' }}>Manage your daily tasks and stay organized</p>
          </div>
          <button 
            className="btn btn-primary btn-large"
            onClick={() => setShowAddModal(true)}
          >
            <Plus size={20} />
            New Task
          </button>
        </div>

        {/* Progress */}
        <div style={{ marginTop: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>Today's Progress</span>
            <span>{completedCount}/{totalCount} tasks</span>
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-tabs">
        <button 
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({tasks.length})
        </button>
        <button 
          className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active ({tasks.filter(t => !t.completed).length})
        </button>
        <button 
          className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed ({tasks.filter(t => t.completed).length})
        </button>
      </div>

      {/* Tasks Grid */}
      <div className="tasks-grid">
        {filteredTasks.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-light)', marginBottom: '1rem' }}>
              No tasks found
            </p>
            <button 
              className="btn btn-primary"
              onClick={() => setShowAddModal(true)}
            >
              Create your first task
            </button>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className="task-item">
              <div 
                className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                onClick={() => toggleTask(task.id)}
              >
                {task.completed && <Check size={16} />}
              </div>
              
              <div className="task-content">
                <div className="task-title" style={{ 
                  textDecoration: task.completed ? 'line-through' : 'none',
                  opacity: task.completed ? 0.7 : 1
                }}>
                  {task.title}
                </div>
                <div className="task-meta">
                  {task.time && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={12} />
                      {task.time}
                    </span>
                  )}
                  <span className={`task-priority priority-${task.priority}`}>
                    <Flag size={12} />
                    {task.priority}
                  </span>
                </div>
              </div>

              <button 
                className="btn-outline" 
                style={{ padding: '0.5rem' }}
                onClick={() => deleteTask(task.id)}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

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