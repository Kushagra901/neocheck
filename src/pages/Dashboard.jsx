import React from 'react';
import { format } from 'date-fns';
import { 
  Coffee, 
  TrendingUp, 
  Clock, 
  MapPin, 
  LogOut,
  Sun,
  Moon,
  Activity,
  Calendar,
  Award,
  Zap
} from 'lucide-react';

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

  const quickLocations = [
    { name: 'Office', icon: '💼', color: '#4361ee', count: 12 },
    { name: 'Home', icon: '🏠', color: '#06d6a0', count: 8 },
    { name: 'Gym', icon: '💪', color: '#ef476f', count: 5 },
    { name: 'Coffee', icon: '☕', color: '#ffb703', count: 3 },
    { name: 'Meeting', icon: '🤝', color: '#9d4edd', count: 4 },
    { name: 'Study', icon: '📚', color: '#4cc9f0', count: 6 },
  ];

  return (
    <div className="page">
      {/* Welcome Card */}
      <div className="welcome-card">
        <div className="welcome-content">
          <h1 className="welcome-title">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}!
          </h1>
          <div className="welcome-date">
            <Calendar size={20} />
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
            <span style={{ marginLeft: '1rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Zap size={16} />
              {todayCheckIns} check-ins today
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <TrendingUp size={24} />
          </div>
          <div className="stat-value">{todayCheckIns}</div>
          <div className="stat-label">Check-ins Today</div>
          <div className="stat-trend trend-up">↑ 12%</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <Clock size={24} />
          </div>
          <div className="stat-value">{totalHours}</div>
          <div className="stat-label">Hours Tracked</div>
          <div className="stat-trend trend-up">↑ 8%</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <Award size={24} />
          </div>
          <div className="stat-value">7</div>
          <div className="stat-label">Day Streak</div>
          <div className="stat-trend trend-up">🔥</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <Activity size={24} />
          </div>
          <div className="stat-value">{history.length}</div>
          <div className="stat-label">Total Activities</div>
          <div className="stat-trend">⭐</div>
        </div>
      </div>

      {/* Current Status */}
      {currentStatus ? (
        <div className="status-card active">
          <div className="status-icon">
            <MapPin size={32} />
          </div>
          <h2 className="status-location">{currentStatus.location}</h2>
          <p className="status-time">
            Checked in at {format(new Date(currentStatus.timestamp), 'h:mm a')}
          </p>
          <div className="status-actions">
            <button className="checkout-btn" onClick={handleCheckOut}>
              <LogOut size={20} />
              Check Out
            </button>
          </div>
        </div>
      ) : (
        <>
          <h2 className="section-title">
            <Coffee size={24} />
            Quick Check-in
          </h2>
          <div className="quick-actions-grid">
            {quickLocations.map(loc => (
              <button
                key={loc.name}
                className="quick-action-card"
                onClick={() => handleCheckIn(loc.name)}
                style={{ borderColor: loc.color }}
              >
                <div className="quick-action-icon">{loc.icon}</div>
                <div className="quick-action-name">{loc.name}</div>
                <div className="quick-action-count">{loc.count} today</div>
              </button>
            ))}
          </div>
        </>
      )}

      {/* Recent Activity */}
      <div className="activity-card">
        <div className="activity-header">
          <div className="activity-header-left">
            <div className="activity-header-icon">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="activity-header-title">Recent Activity</h3>
              <p className="activity-header-subtitle">Your latest check-ins</p>
            </div>
          </div>
          <div className="activity-filter">
            <button className="filter-btn active">All</button>
            <button className="filter-btn">Check-ins</button>
            <button className="filter-btn">Check-outs</button>
          </div>
        </div>

        <div className="activity-timeline">
          {recentActivities.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-light)' }}>
              <p>No activity yet. Start by checking in!</p>
            </div>
          ) : (
            recentActivities.map(item => (
              <div key={item.id} className="timeline-item">
                <div className={`timeline-dot ${item.type === 'in' ? 'in' : 'out'}`} />
                <div className="timeline-content">
                  <div className="timeline-title">{item.location}</div>
                  <div className="timeline-time">
                    {format(new Date(item.timestamp), 'h:mm a')}
                    {item.duration && (
                      <>
                        <span>•</span>
                        <span>{item.duration}</span>
                      </>
                    )}
                  </div>
                </div>
                <span className={`timeline-badge ${item.type === 'in' ? 'badge-in' : 'badge-out'}`}>
                  {item.type === 'in' ? 'IN' : 'OUT'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;