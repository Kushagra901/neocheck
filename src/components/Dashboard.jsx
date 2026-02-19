import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';

const Dashboard = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dashboard">
      <div className="time-display">
        {format(time, 'HH:mm')}
        <span>{format(time, 'ss')}</span>
      </div>
      <div className="date-display">
        {format(time, 'EEEE, MMMM d, yyyy')}
      </div>
    </div>
  );
};

export default Dashboard;