import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, Github, Trophy, Zap, Users, TrendingUp, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  
  const [errors, setErrors] = useState({});
  const [recentUsers, setRecentUsers] = useState([]);

  // Load recently used emails
  useEffect(() => {
    const recent = localStorage.getItem('recentEmails');
    if (recent) {
      setRecentUsers(JSON.parse(recent));
    }
  }, []);

  // Demo accounts for quick login
  const demoAccounts = [
    { email: 'demo@neocheck.com', password: 'demo123', name: 'Demo User', icon: '👤', color: '#4361ee' },
    { email: 'john@example.com', password: 'password123', name: 'John Doe', icon: '👨‍💼', color: '#06d6a0' },
    { email: 'jane@example.com', password: 'password123', name: 'Jane Smith', icon: '👩‍💼', color: '#ffb703' },
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const result = await login(formData.email, formData.password, formData.rememberMe);
    if (result.success) {
      // Save email to recent list
      const recent = [formData.email, ...recentUsers.filter(e => e !== formData.email)].slice(0, 3);
      localStorage.setItem('recentEmails', JSON.stringify(recent));
      navigate('/dashboard');
    }
  };

  const handleDemoLogin = async (email, password) => {
    setFormData({ email, password, rememberMe: true });
    const result = await login(email, password, true);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSocialLogin = (provider) => {
    // Simulate social login with demo account
    if (provider === 'Google') {
      handleDemoLogin('john@example.com', 'password123');
    } else if (provider === 'GitHub') {
      handleDemoLogin('jane@example.com', 'password123');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-bg" />
      
      <div className="auth-split">
        {/* Brand Side - Left Column */}
        <div className="auth-brand">
          <div className="brand-content">
            <div className="brand-logo">
              <Trophy size={32} />
              <span>NEOCHECK</span>
            </div>
            
            <h1 className="brand-title">
              Take Control of<br />Your Daily Life
            </h1>
            
            <p className="brand-description">
              Join 10,000+ users who have transformed their productivity with our intelligent life management system.
            </p>

            {/* Stats Counter */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr 1fr', 
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>10K+</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>Active Users</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>50K+</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>Tasks Done</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>100K+</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>Check-ins</div>
              </div>
            </div>

            <div className="brand-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <TrendingUp size={20} />
                </div>
                <div className="feature-text">
                  <h4>Smart Tracking</h4>
                  <p>Automatically track your daily activities</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <Award size={20} />
                </div>
                <div className="feature-text">
                  <h4>Earn Achievements</h4>
                  <p>Unlock badges as you build habits</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <Users size={20} />
                </div>
                <div className="feature-text">
                  <h4>Community Challenges</h4>
                  <p>Compete with friends and stay motivated</p>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="brand-testimonial">
            <p className="testimonial-text">
              "NEOCHECK has completely transformed how I manage my daily life. The habit tracker is a game-changer!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">
                <img src="https://i.pravatar.cc/40?img=7" alt="Sarah" style={{ width: '100%', borderRadius: '50%' }} />
              </div>
              <div className="author-info">
                <h5>Sarah Johnson</h5>
                <p>Productivity Coach · 2,500+ check-ins</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Side - Right Column */}
        <div className="auth-form-side">
          <div className="auth-header">
            <h2>Welcome Back! 👋</h2>
            <p>Sign in to continue your journey</p>
          </div>

          {/* Recent Users (Quick Access) */}
          {recentUsers.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>
                Recent logins:
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {recentUsers.map((email, index) => (
                  <button
                    key={index}
                    onClick={() => setFormData(prev => ({ ...prev, email }))}
                    style={{
                      padding: '0.5rem 1rem',
                      background: 'var(--surface)',
                      border: '2px solid var(--border)',
                      borderRadius: '2rem',
                      fontSize: '0.875rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      color: 'var(--text)'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                  >
                    {email}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Social Login */}
          <div className="social-login">
            <button 
              className="social-btn google"
              onClick={() => handleSocialLogin('Google')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#DB4437" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#4285F4" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
            
            <button 
              className="social-btn github"
              onClick={() => handleSocialLogin('GitHub')}
            >
              <Github size={20} />
              GitHub
            </button>
          </div>

          <div className="divider">
            <span>or continue with email</span>
          </div>

          {/* Demo Login Cards */}
          <div style={{ marginBottom: '2rem' }}>
            <p style={{ 
              fontSize: '0.875rem', 
              color: 'var(--primary)', 
              fontWeight: 600,
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Zap size={16} />
              Quick Demo Access
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {demoAccounts.map((account, index) => (
                <button
                  key={index}
                  className="demo-btn"
                  onClick={() => handleDemoLogin(account.email, account.password)}
                  style={{
                    flex: 1,
                    minWidth: '120px',
                    padding: '0.75rem',
                    border: '2px solid',
                    borderColor: account.color,
                    borderRadius: 'var(--radius-sm)',
                    background: 'transparent',
                    color: account.color,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = account.color;
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = account.color;
                  }}
                >
                  <span>{account.icon}</span>
                  <span>{account.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-wrapper">
              <Mail className="input-icon" size={20} />
              <input
                type="email"
                name="email"
                className={`input-field ${errors.email ? 'error' : ''}`}
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            {errors.email && <div className="error-message">{errors.email}</div>}

            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input
                type="password"
                name="password"
                className={`input-field ${errors.password ? 'error' : ''}`}
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            {errors.password && <div className="error-message">{errors.password}</div>}

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Remember me for 30 days</span>
              </label>
              <Link to="/forgot-password" className="forgot-link">
                Forgot password?
              </Link>
            </div>

            <button 
              type="submit" 
              className={`auth-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? (
                'Signing in...'
              ) : (
                <>
                  <LogIn size={20} />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Don't have an account? <Link to="/register">Create free account</Link>
            </p>
            <p style={{ fontSize: '0.8rem', marginTop: '1rem', opacity: 0.7 }}>
              By signing in, you agree to our Terms and Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;