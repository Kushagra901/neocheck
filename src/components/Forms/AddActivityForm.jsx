import React, { useState } from 'react';
import { Modal, Button } from '../Common';

const AddActivityForm = ({ onClose, onAdd }) => {
  const [activity, setActivity] = useState({
    name: '',
    category: 'work',
    time: '',
    icon: '📍'
  });

  const categories = [
    { value: 'work', label: '💼 Work' },
    { value: 'fitness', label: '💪 Fitness' },
    { value: 'food', label: '🍽️ Food' },
    { value: 'social', label: '👥 Social' },
    { value: 'learning', label: '📚 Learning' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!activity.name.trim()) return;
    onAdd({ ...activity, id: Date.now() });
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Add New Activity">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Activity Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g., Morning Run"
            value={activity.name}
            onChange={(e) => setActivity({...activity, name: e.target.value})}
            autoFocus
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={activity.category}
              onChange={(e) => setActivity({...activity, category: e.target.value})}
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Time (optional)</label>
            <input
              type="time"
              className="form-input"
              value={activity.time}
              onChange={(e) => setActivity({...activity, time: e.target.value})}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Icon (emoji)</label>
          <input
            type="text"
            className="form-input"
            placeholder="📍"
            value={activity.icon}
            onChange={(e) => setActivity({...activity, icon: e.target.value})}
            maxLength="2"
          />
        </div>

        <div className="form-actions">
          <Button type="submit" variant="primary" fullWidth>
            Add Activity
          </Button>
          <Button type="button" variant="outline" onClick={onClose} fullWidth>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddActivityForm;