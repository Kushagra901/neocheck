import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { getUserByEmail, getUserHistory } from '../utils/demoData.js';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('user', null);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useLocalStorage('users', []);

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Simulate loading
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const token = localStorage.getItem('auth_token');
        const rememberedUser = localStorage.getItem('rememberedUser');
        
        if (token && rememberedUser) {
          const userData = JSON.parse(rememberedUser);
          setUser(userData);
          console.log('Restored user session:', userData.email);
        } else {
          // Clear any partial session data
          localStorage.removeItem('auth_token');
          localStorage.removeItem('rememberedUser');
          setUser(null);
          console.log('No active session');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('auth_token');
        localStorage.removeItem('rememberedUser');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password, rememberMe = false) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const foundUser = users.find(u => u.email === email && u.password === password);
      
      if (!foundUser) {
        throw new Error('Invalid email or password');
      }

      const { password: _, ...userWithoutPassword } = foundUser;
      
      const userHistory = getUserHistory(email);
      
      const userData = {
        ...userWithoutPassword,
        history: userHistory.slice(0, 10)
      };
      
      setUser(userData);
      
      // Set auth token
      const token = 'demo-token-' + Date.now();
      localStorage.setItem('auth_token', token);
      
      if (rememberMe) {
        localStorage.setItem('rememberedUser', JSON.stringify(userData));
      } else {
        localStorage.removeItem('rememberedUser');
      }
      
      toast.success(`Welcome back, ${foundUser.name}! 🎉`);
      return { success: true, user: userData };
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
      await new Promise(resolve => setTimeout(resolve, 1000));

      const existingUser = users.find(u => u.email === userData.email);
      if (existingUser) {
        throw new Error('User already exists');
      }

      const newUser = {
        id: Date.now().toString(),
        ...userData,
        avatar: getAvatarIcon(userData.name),
        role: 'user',
        createdAt: new Date().toISOString(),
        preferences: {
          theme: 'light',
          notifications: true,
          language: 'en'
        },
        stats: {
          totalCheckIns: 0,
          currentStreak: 0,
          longestStreak: 0,
          achievements: []
        }
      };

      setUsers([...users, newUser]);

      const { password, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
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
    localStorage.removeItem('auth_token');
    localStorage.removeItem('rememberedUser');
    toast.success('Logged out successfully');
  };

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