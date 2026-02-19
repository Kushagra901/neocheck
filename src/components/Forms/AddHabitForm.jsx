import React, { useState } from 'react';
import { Modal, Button } from '../Common';

const AddHabitForm = ({ onClose, onAdd }) => {
  const [habit, setHabit] = useState({
    name: '',
    category: 'health',
    goal: 1,
    unit: 'times',
    icon: '⭐'
  });

  const categories = [
    { value: 'health', label: '❤️ Health' },
    { value: 'mind', label: '🧠 Mind' },
    { value: 'fitness', label: '💪 Fitness' },
    { value: 'learning', label: '📚 Learning' },
    { value: 'social', label: '👥 Social' }
  ];

  const units = [
    'times', 'minutes', 'hours', 'pages', 'glasses', 'steps'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!habit.name.trim()) return;
    onAdd({ ...habit, id: Date.now(), streak: 0, completed: false });
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Create New Habit">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Habit Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g., Drink Water"
            value={habit.name}
            onChange={(e) => setHabit({...habit, name: e.target.value})}
            autoFocus
          />
        </div>

        <div className="form-group">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={habit.category}
            onChange={(e) => setHabit({...habit, category: e.target.value})}
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Daily Goal</label>
            <input
              type="number"
              className="form-input"
              value={habit.goal}
              onChange={(e) => setHabit({...habit, goal: parseInt(e.target.value)})}
              min="1"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Unit</label>
            <select
              className="form-select"
              value={habit.unit}
              onChange={(e) => setHabit({...habit, unit: e.target.value})}
            >
              {units.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Icon</label>
          <input
            type="text"
            className="form-input"
            placeholder="⭐"
            value={habit.icon}
            onChange={(e) => setHabit({...habit, icon: e.target.value})}
          />
        </div>

        <div className="form-actions">
          <Button type="submit" variant="primary" fullWidth>
            Create Habit
          </Button>
          <Button type="button" variant="outline" onClick={onClose} fullWidth>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddHabitForm;