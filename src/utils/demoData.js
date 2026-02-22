// Demo users data for quick login
export const initializeDemoData = () => {
  // Check if users already exist in localStorage
  const existingUsers = localStorage.getItem('users');

  if (!existingUsers || existingUsers === '[]') {
    // Create demo users with different roles and preferences
    const demoUsers = [
      {
        id: '1',
        name: 'Demo User',
        email: 'demo@neocheck.com',
        password: 'demo123',
        avatar: '👤',
        role: 'demo',
        createdAt: new Date().toISOString(),
        preferences: {
          theme: 'light',
          notifications: true,
          language: 'en'
        },
        stats: {
          totalCheckIns: 156,
          currentStreak: 12,
          longestStreak: 21,
          achievements: ['early-bird', 'marathoner']
        }
      },
      {
        id: '2',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        avatar: '👨‍💼',
        role: 'user',
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
        preferences: {
          theme: 'dark',
          notifications: true,
          language: 'en'
        },
        stats: {
          totalCheckIns: 89,
          currentStreak: 7,
          longestStreak: 15,
          achievements: ['fitness-freak', 'early-bird']
        }
      },
      {
        id: '3',
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        avatar: '👩‍💼',
        role: 'user',
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days ago
        preferences: {
          theme: 'light',
          notifications: false,
          language: 'en'
        },
        stats: {
          totalCheckIns: 234,
          currentStreak: 21,
          longestStreak: 30,
          achievements: ['social-butterfly', 'bookworm', 'early-bird']
        }
      },
      {
        id: '4',
        name: 'Mike Johnson',
        email: 'mike@example.com',
        password: 'password123',
        avatar: '👨‍💻',
        role: 'premium',
        createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(), // 60 days ago
        preferences: {
          theme: 'dark',
          notifications: true,
          language: 'en'
        },
        stats: {
          totalCheckIns: 567,
          currentStreak: 45,
          longestStreak: 60,
          achievements: ['consistency-king', 'marathoner', 'early-bird', 'fitness-freak']
        }
      },
      {
        id: '5',
        name: 'Sarah Williams',
        email: 'sarah@example.com',
        password: 'password123',
        avatar: '👩‍🎓',
        role: 'user',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
        preferences: {
          theme: 'light',
          notifications: true,
          language: 'en'
        },
        stats: {
          totalCheckIns: 23,
          currentStreak: 3,
          longestStreak: 5,
          achievements: []
        }
      }
    ];

    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(demoUsers));

    // Also create some sample data for demo users
    createSampleData('demo@neocheck.com');
    createSampleData('john@example.com');
    createSampleData('jane@example.com');

    console.log('✅ Demo data initialized successfully!');
  }
};

// Create sample check-in history for demo users
const createSampleData = (email) => {
  const storageKey = `checkInHistory_${email}`;
  const existingData = localStorage.getItem(storageKey);

  if (!existingData) {
    const sampleHistory = [];
    const locations = ['Home', 'Office', 'Gym', 'Coffee Shop', 'Meeting', 'Study', 'Restaurant'];

    // Generate 30 days of sample data
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      // Random number of check-ins per day (1-5)
      const checkInsPerDay = Math.floor(Math.random() * 5) + 1;

      for (let j = 0; j < checkInsPerDay; j++) {
        const location = locations[Math.floor(Math.random() * locations.length)];
        const checkInTime = new Date(date);
        checkInTime.setHours(8 + Math.floor(Math.random() * 12), Math.floor(Math.random() * 60));

        const checkOutTime = new Date(checkInTime);
        checkOutTime.setHours(checkInTime.getHours() + 1 + Math.floor(Math.random() * 3));

        const durationMinutes = Math.floor((checkOutTime - checkInTime) / 60000);
        const hours = Math.floor(durationMinutes / 60);
        const minutes = durationMinutes % 60;
        const duration = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

        // Check-in
        sampleHistory.push({
          id: Date.now() - i * 1000 - j,
          type: 'in',
          location,
          timestamp: checkInTime.toISOString()
        });

        // Check-out
        sampleHistory.push({
          id: Date.now() - i * 1000 - j - 500,
          type: 'out',
          location,
          timestamp: checkOutTime.toISOString(),
          duration,
          durationMinutes
        });
      }
    }

    // Sort by date (newest first)
    sampleHistory.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    localStorage.setItem(storageKey, JSON.stringify(sampleHistory));

    // Also set it to the global 'checkInHistory' if it's the main demo user
    // This ensures the dashboard has data even without fetching the specific user
    if (email === 'demo@neocheck.com') {
      localStorage.setItem('checkInHistory', JSON.stringify(sampleHistory));
    }
  }
};

// Helper function to get demo users list
export const getDemoUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

export const clearDemoData = () => {
  localStorage.removeItem('users');
  localStorage.removeItem('checkInHistory_demo@neocheck.com');
  localStorage.removeItem('checkInHistory_john@example.com');
  localStorage.removeItem('checkInHistory_jane@example.com');
  localStorage.removeItem('checkInHistory');
  console.log('🗑️ Demo data cleared');
};

// Helper function to check if demo data exists
export const hasDemoData = () => {
  return localStorage.getItem('users') !== null;
};

// Get user by email
export const getUserByEmail = (email) => {
  const users = getDemoUsers();
  return users.find(u => u.email === email);
};

// Get user's check-in history
export const getUserHistory = (email) => {
  const storageKey = `checkInHistory_${email}`;
  const history = localStorage.getItem(storageKey);
  return history ? JSON.parse(history) : [];
};