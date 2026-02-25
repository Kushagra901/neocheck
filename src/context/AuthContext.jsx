import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get users from localStorage or initialize with demo users
  const getUsers = () => {
    const users = localStorage.getItem('users');
    if (users) {
      return JSON.parse(users);
    }
    // Initialize with demo users
    const demoUsers = [
      {
        id: '1',
        name: 'Alex Chen',
        email: 'demo@neocheck.com',
        password: 'demo123',
        avatar: '🚀',
        role: 'Productivity Enthusiast',
        interests: ['productivity', 'fitness'],
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'John Martinez',
        email: 'john@example.com',
        password: 'password123',
        avatar: '💼',
        role: 'Business Executive',
        interests: ['work', 'productivity'],
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Jane Zhang',
        email: 'jane@example.com',
        password: 'password123',
        avatar: '🎨',
        role: 'Creative Director',
        interests: ['wellness', 'social'],
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('users', JSON.stringify(demoUsers));
    return demoUsers;
  };

  // Check for saved session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('auth_token');
    
    if (savedUser && token) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Failed to restore session');
        localStorage.removeItem('user');
        localStorage.removeItem('auth_token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password, rememberMe = false) => {
    setLoading(true);
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const users = getUsers();
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Remove password from user object
      const { password: _, ...userWithoutPassword } = user;
      
      setUser(userWithoutPassword);
      
      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      localStorage.setItem('auth_token', 'demo-token-' + Date.now());
      
      // Handle remember me
      if (rememberMe) {
        localStorage.setItem('rememberedUser', JSON.stringify(userWithoutPassword));
      }
      
      toast.success(`Welcome back, ${user.name}! 🎉`);
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const users = getUsers();
      
      // Check if user already exists
      const existingUser = users.find(u => u.email === userData.email);
      if (existingUser) {
        throw new Error('User already exists with this email');
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        password: userData.password,
        avatar: getAvatarIcon(userData.name),
        role: 'New User',
        interests: userData.interests || [],
        createdAt: new Date().toISOString(),
        preferences: {
          theme: 'light',
          notifications: true
        }
      };

      // Add to users list
      const updatedUsers = [...users, newUser];
      localStorage.setItem('users', JSON.stringify(updatedUsers));

      // Log user in (remove password from stored user)
      const { password: _, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      localStorage.setItem('auth_token', 'demo-token-' + Date.now());

      toast.success('Account created successfully! 🎉');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('auth_token');
    localStorage.removeItem('rememberedUser');
    toast.success('Logged out successfully');
  };

  // Helper to get avatar icon based on name
  const getAvatarIcon = (name) => {
    const icons = ['👤', '👨', '👩', '🧑', '👱', '👴', '👵'];
    const index = name.length % icons.length;
    return icons[index];
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};