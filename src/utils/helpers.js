export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const calculateStreak = (history) => {
  let streak = 0;
  const today = new Date().toDateString();
  
  for (let i = 0; i < history.length; i++) {
    const itemDate = new Date(history[i].timestamp).toDateString();
    if (itemDate === today) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

export const groupByCategory = (items, key) => {
  return items.reduce((acc, item) => {
    const category = item[key];
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {});
};