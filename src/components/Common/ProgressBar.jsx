import React from 'react';

const ProgressBar = ({ value, max = 100, showLabel = true, height = '8px' }) => {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className="progress-wrapper">
      {showLabel && (
        <div className="progress-label">
          <span>{value}/{max}</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div className="progress-container" style={{ height }}>
        <div 
          className="progress-bar" 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;