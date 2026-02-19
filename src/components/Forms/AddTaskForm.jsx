import React, { useState } from 'react';

const AddTaskForm = ({ onClose, onAdd }) => {
  const [task, setTask] = useState({
    title: '',
    priority: 'medium',
    time: '',
    category: 'work'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.title.trim()) return;

    onAdd({
      id: Date.now(),
      ...task,
      completed: false,
      createdAt: new Date().toISOString()
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Create New Task</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Task Title</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Complete project report"
              value={task.title}
              onChange={(e) => setTask({...task, title: e.target.value})}
              autoFocus
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select 
                className="form-select"
                value={task.priority}
                onChange={(e) => setTask({...task, priority: e.target.value})}
              >
                <option value="high">🔴 High Priority</option>
                <option value="medium">🟡 Medium Priority</option>
                <option value="low">🟢 Low Priority</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Time (optional)</label>
              <input
                type="time"
                className="form-input"
                value={task.time}
                onChange={(e) => setTask({...task, time: e.target.value})}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select 
              className="form-select"
              value={task.category}
              onChange={(e) => setTask({...task, category: e.target.value})}
            >
              <option value="work">💼 Work</option>
              <option value="personal">🏠 Personal</option>
              <option value="health">💪 Health</option>
              <option value="learning">📚 Learning</option>
              <option value="social">👥 Social</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              Create Task
            </button>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskForm;