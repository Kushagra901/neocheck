import React from 'react';

const Achievements = ({ stats }) => {
  const badges = [
    { id: 1, name: 'Early Bird', icon: '🐦', condition: 'Check in before 8am for 7 days', unlocked: stats?.earlyBird || false },
    { id: 2, name: 'Marathoner', icon: '🏃', condition: '100 hours of activity', unlocked: stats?.marathoner || false },
    { id: 3, name: 'Social Butterfly', icon: '🦋', condition: '50 social check-ins', unlocked: stats?.social || false },
    { id: 4, name: 'Consistency King', icon: '👑', condition: '30 day streak', unlocked: stats?.streak30 || false },
    { id: 5, name: 'Workaholic', icon: '💼', condition: '40 hour work week', unlocked: stats?.workaholic || false },
    { id: 6, name: 'Zen Master', icon: '🧘', condition: '30 days meditation', unlocked: stats?.zen || false },
    { id: 7, name: 'Bookworm', icon: '📚', condition: '10 books read', unlocked: stats?.bookworm || false },
    { id: 8, name: 'Fitness Freak', icon: '💪', condition: '50 workouts', unlocked: stats?.fitness || false },
  ];

  return (
    <div className="card">
      <h3 className="card-title">🏆 Achievements</h3>
      <div className="achievements-grid">
        {badges.map(badge => (
          <div key={badge.id} className={`badge ${badge.unlocked ? 'unlocked' : 'locked'}`}>
            <span className="badge-icon">{badge.icon}</span>
            <span className="badge-name">{badge.name}</span>
            {!badge.unlocked && (
              <small style={{ fontSize: '0.7rem', marginTop: '0.25rem' }}>{badge.condition}</small>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;