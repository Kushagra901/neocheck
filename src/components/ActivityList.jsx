import React from 'react';
import { format } from 'date-fns';
import { Clock, Filter } from 'lucide-react';

const ActivityList = ({ history }) => {
  const recentActivities = history.slice(0, 10);

  return (
    <div className="activity-list">
      <div className="activity-header">
        <div className="flex items-center gap-2">
          <Clock size={18} />
          <span>Recent Activity</span>
        </div>
        <button className="btn-outline" style={{ padding: '0.25rem 0.5rem' }}>
          <Filter size={14} />
          <span style={{ marginLeft: '0.25rem' }}>Filter</span>
        </button>
      </div>

      {recentActivities.length === 0 ? (
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>No activity yet</p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Click a location to check in
          </p>
        </div>
      ) : (
        recentActivities.map(item => (
          <div key={item.id} className="activity-item">
            <div className="activity-info">
              <div className={`activity-dot ${item.type === 'in' ? 'dot-in' : 'dot-out'}`} />
              <div>
                <div className="activity-location">{item.location}</div>
                <div className="activity-time">
                  {format(new Date(item.timestamp), 'h:mm a')}
                  {item.duration && (
                    <span className="activity-duration">• {item.duration}</span>
                  )}
                </div>
              </div>
            </div>
            <span className={`activity-type-badge ${item.type === 'in' ? 'badge-in' : 'badge-out'}`}>
              {item.type === 'in' ? 'CHECK IN' : 'CHECK OUT'}
            </span>
          </div>
        ))
      )}
    </div>
  );
};

export default ActivityList;