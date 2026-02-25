// Initialize demo users in localStorage
export const initializeDemoData = () => {
  // Check if users already exist
  const existingUsers = localStorage.getItem('users');
  
  if (!existingUsers) {
    // Create demo users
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
          notifications: true
        }
      },
      {
        id: '2',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        avatar: '👨‍💼',
        role: 'user',
        createdAt: new Date().toISOString(),
        preferences: {
          theme: 'dark',
          notifications: true
        }
      },
      {
        id: '3',
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        avatar: '👩‍💼',
        role: 'user',
        createdAt: new Date().toISOString(),
        preferences: {
          theme: 'light',
          notifications: true
        }
      }
    ];
    
    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(demoUsers));
    console.log('✅ Demo users created:', demoUsers);
  } else {
    console.log('✅ Demo users already exist');
  }
};

// Helper to get all users
export const getUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

// Helper to find user by email
export const findUserByEmail = (email) => {
  const users = getUsers();
  return users.find(u => u.email === email);
};

// Helper to validate login
export const validateLogin = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  return user || null;
};