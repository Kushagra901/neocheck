import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  LogIn, 
  Github, 
  Chrome,
  Sparkles,
  Shield,
  Clock,
  Calendar,
  Activity,
  Award,
  TrendingUp,
  Users,
  Star,
  Zap,
  Eye,
  EyeOff,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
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
  const [showPassword, setShowPassword] = useState(false);
  const [activeDemo, setActiveDemo] = useState(null);

  // Demo accounts
  const demoAccounts = [
    { 
      email: 'demo@neocheck.com', 
      password: 'demo123', 
      name: 'Alex Chen', 
      role: 'Productivity Enthusiast',
      stats: '156 check-ins · 12 day streak',
      color: '#4361ee',
      gradient: 'linear-gradient(135deg, #4361ee, #4895ef)',
      icon: '🚀'
    },
    { 
      email: 'john@example.com', 
      password: 'password123', 
      name: 'John Martinez', 
      role: 'Business Executive',
      stats: '89 check-ins · 7 day streak',
      color: '#06d6a0',
      gradient: 'linear-gradient(135deg, #06d6a0, #4cc9f0)',
      icon: '💼'
    },
    { 
      email: 'jane@example.com', 
      password: 'password123', 
      name: 'Jane Zhang', 
      role: 'Creative Director',
      stats: '234 check-ins · 21 day streak',
      color: '#f72585',
      gradient: 'linear-gradient(135deg, #f72585, #b5179e)',
      icon: '🎨'
    },
  ];

  const features = [
    { icon: <Activity size={18} />, text: 'Smart Tracking', color: '#4361ee' },
    { icon: <Award size={18} />, text: 'Achievements', color: '#f72585' },
    { icon: <TrendingUp size={18} />, text: 'Analytics', color: '#06d6a0' },
    { icon: <Calendar size={18} />, text: 'Streaks', color: '#ffb703' },
    { icon: <Shield size={18} />, text: 'Privacy', color: '#9d4edd' },
    { icon: <Clock size={18} />, text: 'Real-time', color: '#4cc9f0' },
  ];

  const testimonials = [
    {
      quote: "This app has completely transformed how I manage my daily routine. The habit tracker is revolutionary!",
      author: "Sarah Johnson",
      role: "Productivity Coach",
      avatar: "https://i.pravatar.cc/100?img=7",
      rating: 5
    },
    {
      quote: "Finally, an app that understands how I work. The analytics are incredibly insightful.",
      author: "Michael Chen",
      role: "Software Engineer",
      avatar: "https://i.pravatar.cc/100?img=8",
      rating: 5
    }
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
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const result = await login(formData.email, formData.password, formData.rememberMe);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  const handleDemoLogin = async (email, password, index) => {
    setActiveDemo(index);
    setFormData({ email, password, rememberMe: true });
    
    setTimeout(async () => {
      const result = await login(email, password, true);
      if (result.success) {
        navigate('/dashboard');
      }
      setActiveDemo(null);
    }, 500);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="auth-wrapper">
      {/* Animated Background */}
      <div className="auth-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>

      <div className="auth-container">
        {/* Left Side - Brand Showcase */}
        <div className="auth-showcase">
          <div className="showcase-content">
            <div className="brand-header">
              <div className="brand-logo">
                <Zap size={32} />
                <span>NEOCHECK</span>
              </div>
              <div className="brand-badge">
                <span className="badge-pulse"></span>
                Live • 50k+ users
              </div>
            </div>

            <h1 className="showcase-title">
              Master Your<br />
              <span className="gradient-text">Daily Life</span>
            </h1>

            <p className="showcase-description">
              Join thousands of users who have transformed their productivity with our intelligent life management platform.
            </p>

            {/* Stats Grid */}
            <div className="stats-grid-modern">
              <div className="stat-card-modern">
                <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #4361ee, #4895ef)' }}>
                  <Users size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-number">50K+</div>
                  <div className="stat-label">Active Users</div>
                </div>
              </div>
              <div className="stat-card-modern">
                <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f72585, #b5179e)' }}>
                  <Award size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-number">100K+</div>
                  <div className="stat-label">Tasks Done</div>
                </div>
              </div>
              <div className="stat-card-modern">
                <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #06d6a0, #4cc9f0)' }}>
                  <TrendingUp size={24} />
                </div>
                <div className="stat-info">
                  <div className="stat-number">1M+</div>
                  <div className="stat-label">Check-ins</div>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="features-grid-modern">
              {features.map((feature, index) => (
                <div key={index} className="feature-chip" style={{ borderColor: feature.color }}>
                  <span className="feature-chip-icon" style={{ color: feature.color }}>
                    {feature.icon}
                  </span>
                  <span className="feature-chip-text">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="testimonials-slider">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="testimonial-card-modern">
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#ffb703" color="#ffb703" />
                    ))}
                  </div>
                  <p className="testimonial-quote">"{testimonial.quote}"</p>
                  <div className="testimonial-author">
                    <img src={testimonial.avatar} alt={testimonial.author} />
                    <div>
                      <h5>{testimonial.author}</h5>
                      <p>{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="auth-form-container">
          <div className="form-card">
            <div className="form-header">
              <h2>Welcome Back! 👋</h2>
              <p>Sign in to continue your journey</p>
            </div>

            {/* Social Login */}
            <div className="social-login-modern">
              <button className="social-btn-modern google">
                <Chrome size={20} />
                <span>Google</span>
              </button>
              <button className="social-btn-modern github">
                <Github size={20} />
                <span>GitHub</span>
              </button>
            </div>

            <div className="divider-modern">
              <span>or continue with</span>
            </div>

            {/* Demo Accounts */}
            <div className="demo-accounts">
              <div className="demo-label">
                <Sparkles size={16} />
                <span>Quick Demo Access</span>
              </div>
              <div className="demo-grid">
                {demoAccounts.map((account, index) => (
                  <button
                    key={index}
                    className={`demo-account-card ${activeDemo === index ? 'active' : ''}`}
                    onClick={() => handleDemoLogin(account.email, account.password, index)}
                    style={{ borderColor: account.color }}
                  >
                    <div className="demo-account-avatar" style={{ background: account.gradient }}>
                      {account.icon}
                    </div>
                    <div className="demo-account-info">
                      <h4>{account.name}</h4>
                      <p>{account.role}</p>
                      <span className="demo-account-stats">{account.stats}</span>
                    </div>
                    {activeDemo === index ? (
                      <div className="demo-loading">
                        <div className="spinner-small"></div>
                      </div>
                    ) : (
                      <ArrowRight size={18} className="demo-arrow" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="divider-modern">
              <span>or sign in with email</span>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="auth-form-modern">
              <div className="input-group-modern">
                <Mail className="input-icon" size={20} />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                />
                {formData.email && !errors.email && (
                  <CheckCircle size={18} className="input-success" />
                )}
              </div>
              {errors.email && <div className="error-message-modern">{errors.email}</div>}

              <div className="input-group-modern">
                <Lock className="input-icon" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'error' : ''}
                />
                <button
                  type="button"
                  className="password-toggle-modern"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <div className="error-message-modern">{errors.password}</div>}

              <div className="form-options-modern">
                <label className="checkbox-modern">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <span className="checkbox-custom"></span>
                  <span className="checkbox-label">Keep me signed in</span>
                </label>
                <Link to="/forgot-password" className="forgot-link-modern">
                  Forgot password?
                </Link>
              </div>

              <button 
                type="submit" 
                className={`submit-btn-modern ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <div className="spinner"></div>
                ) : (
                  <>
                    <LogIn size={20} />
                    Sign In
                  </>
                )}
              </button>
            </form>

            <div className="form-footer">
              <p>
                New to NEOCHECK? <Link to="/register">Create free account →</Link>
              </p>
              <p className="terms-text">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;