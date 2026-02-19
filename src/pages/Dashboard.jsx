import React from 'react';
import { format } from 'date-fns';
import QuickActions from '../components/QuickActions';
import StatsCard from '../components/StatsCard';
import ActivityList from '../components/ActivityList';

const Dashboard = ({ history, currentStatus, setCurrentStatus, setHistory }) => {
  const handleCheckIn = (location) => {
    const newCheckIn = {
      id: Date.now(),
      type: 'in',
      location,
      timestamp: new Date().toISOString()
    };
    setHistory(prev => [newCheckIn, ...prev]);
    setCurrentStatus(newCheckIn);
  };

  const handleCheckOut = () => {
    if (!currentStatus) return;

    const checkInTime = new Date(currentStatus.timestamp);
    const checkOutTime = new Date();
    const durationMinutes = Math.floor((checkOutTime - checkInTime) / 60000);
    
    const hours = Math.floor(durationMinutes / 60);
    const minutes = durationMinutes % 60;
    const duration = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

    const newCheckOut = {
      id: Date.now(),
      type: 'out',
      location: currentStatus.location,
      timestamp: checkOutTime.toISOString(),
      duration
    };

    setHistory(prev => [newCheckOut, ...prev]);
    setCurrentStatus(null);
  };

  // Calculate stats
  const today = new Date().toDateString();
  const todayCheckIns = history.filter(
    item => new Date(item.timestamp).toDateString() === today && item.type === 'in'
  ).length;

  let todayMinutes = 0;
  history
    .filter(item => new Date(item.timestamp).toDateString() === today && item.duration)
    .forEach(item => {
      const [hours, minutes] = item.duration.match(/\d+/g) || [0, 0];
      todayMinutes += (parseInt(hours) * 60) + (parseInt(minutes) || 0);
    });
  const totalHours = (todayMinutes / 60).toFixed(1);

  const recentActivities = history.slice(0, 5);

  return (
    <div className="page">
      {/* Welcome Section */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
          Good {new Date().getHours() < 12 ? 'Morning' : 'Afternoon'} 👋
        </h1>
        <p style={{ color: 'var(--text-light)' }}>
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </p>
      </div>

      {/* Stats */}
      <StatsCard 
        totalCheckIns={todayCheckIns}
        totalHours={totalHours}
        currentStatus={currentStatus}
      />

      {/* Check-in Section */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 className="card-title">
          {currentStatus ? '📍 Currently at' : '📍 Quick Check-in'}
        </h2>
        
        {currentStatus ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
              {currentStatus.location}
            </p>
            <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>
              Checked in at {format(new Date(currentStatus.timestamp), 'h:mm a')}
            </p>
            <button 
              className="btn btn-primary btn-large"
              onClick={handleCheckOut}
              style={{ background: 'var(--danger)', width: '100%' }}
            >
              Check Out
            </button>
          </div>
        ) : (
          <QuickActions onCheckIn={handleCheckIn} />
        )}
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="card-title">Recent Activity</h2>
        <ActivityList history={recentActivities} />
      </div>
    </div>
  );
};

export default Dashboard;