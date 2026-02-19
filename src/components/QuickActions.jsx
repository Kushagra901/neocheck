import React from 'react';

const QUICK_ACTIONS = [
  { id: 1, name: 'Office', icon: '💼', color: '#2563eb' },
  { id: 2, name: 'Home', icon: '🏠', color: '#059669' },
  { id: 3, name: 'Gym', icon: '💪', color: '#dc2626' },
  { id: 4, name: 'Meeting', icon: '🤝', color: '#7c3aed' },
  { id: 5, name: 'Coffee', icon: '☕', color: '#b45309' },
  { id: 6, name: 'Study', icon: '📚', color: '#0d9488' },
];

const QuickActions = ({ onCheckIn }) => {
  return (
    <div className="quick-actions">
      {QUICK_ACTIONS.map(action => (
        <button
          key={action.id}
          className="action-btn"
          onClick={() => onCheckIn(action.name)}
          style={{ '--hover-color': action.color }}
        >
          <span className="action-icon">{action.icon}</span>
          <span className="action-label">{action.name}</span>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;