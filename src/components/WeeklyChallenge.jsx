import React, { useState, useEffect } from 'react';
import { showToast } from '../utils/toast';

const WeeklyChallenge = ({ history }) => {
  const [challenge, setChallenge] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Generate random weekly challenge
    const challenges = [
      {
        id: 1,
        name: '5 Different Locations',
        description: 'Check in at 5 different places this week',
        target: 5,
        reward: '🏆 Explorer Badge'
      },
      {
        id: 2,
        name: 'Early Riser',
        description: 'Check in before 8am for 7 days',
        target: 7,
        reward: '🐦 Early Bird Badge'
      },
      {
        id: 3,
        name: 'Fitness Week',
        description: 'Complete 5 workouts this week',
        target: 5,
        reward: '💪 Fitness Badge'
      },
      {
        id: 4,
        name: 'Social Butterfly',
        description: 'Check in at 3 social locations',
        target: 3,
        reward: '🦋 Social Badge'
      }
    ];

    const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
    setChallenge(randomChallenge);

    // Calculate progress based on history
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const weekHistory = history.filter(item => new Date(item.timestamp) > weekAgo);
    
    if (randomChallenge.id === 1) {
      const uniqueLocations = new Set(weekHistory.map(item => item.location)).size;
      setProgress(uniqueLocations);
    } else if (randomChallenge.id === 2) {
      const earlyCheckIns = weekHistory.filter(item => {
        const hour = new Date(item.timestamp).getHours();
        return hour < 8;
      }).length;
      setProgress(earlyCheckIns);
    } else if (randomChallenge.id === 3) {
      const workouts = weekHistory.filter(item => 
        ['Gym', 'Running', 'Yoga', 'Swimming'].includes(item.location)
      ).length;
      setProgress(workouts);
    } else if (randomChallenge.id === 4) {
      const social = weekHistory.filter(item =>
        ['Coffee', 'Friends', 'Party', 'Dinner'].includes(item.location)
      ).length;
      setProgress(social);
    }
  }, [history]);

  const claimReward = () => {
    showToast.success(`🎉 Congratulations! You earned ${challenge.reward}`);
  };

  if (!challenge) return null;

  const percentage = (progress / challenge.target) * 100;

  return (
    <div className="challenge-card">
      <h4>Weekly Challenge</h4>
      <p>{challenge.name}</p>
      <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>{challenge.description}</p>
      
      <div className="challenge-progress">
        <div className="progress-bar" style={{ width: `${Math.min(percentage, 100)}%` }} />
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', margin: '1rem 0' }}>
        <span>Progress: {progress}/{challenge.target}</span>
        <span>{Math.round(percentage)}%</span>
      </div>

      {percentage >= 100 ? (
        <button className="btn btn-primary" onClick={claimReward}>
          Claim {challenge.reward}
        </button>
      ) : (
        <p className="reward">Reward: {challenge.reward}</p>
      )}
    </div>
  );
};

export default WeeklyChallenge;