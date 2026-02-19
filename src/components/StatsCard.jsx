import React from 'react';

const StatsCard = ({ totalCheckIns, totalHours, currentStatus }) => {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-label">CHECK-INS</div>
        <div className="stat-value">{totalCheckIns}</div>
        <div className="stat-sub">TODAY</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-label">HOURS</div>
        <div className="stat-value">{totalHours}</div>
        <div className="stat-sub">TRACKED</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-label">STATUS</div>
        <div className="stat-value" style={{ 
          fontSize: '1rem',
          color: currentStatus ? 'var(--success)' : 'var(--text-muted)'
        }}>
          {currentStatus ? 'Active' : 'Inactive'}
        </div>
        <div className="stat-sub">
          {currentStatus ? currentStatus.location : 'No session'}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;