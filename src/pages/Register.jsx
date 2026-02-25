import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Lock, 
  Chrome,
  Github,
  Sparkles,
  Shield,
  Eye,
  EyeOff,
  CheckCircle,
  ArrowRight,
  Award,
  Target,
  Heart,
  Zap,
  ArrowLeft
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const Register = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    interests: [],
    terms: false
  });
  
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState(1);

  const interests = [
    { id: 'productivity', label: 'Productivity', icon: '⚡', color: '#4361ee' },
    { id: 'fitness', label: 'Fitness', icon: '💪', color: '#06d6a0' },
    { id: 'learning', label: 'Learning', icon: '📚', color: '#f72585' },
    { id: 'wellness', label: 'Wellness', icon: '🧘', color: '#9d4edd' },
    { id: 'work', label: 'Work', icon: '💼', color: '#ffb703' },
    { id: 'social', label: 'Social', icon: '👥', color: '#4cc9f0' },
  ];

  const benefits = [
    { icon: <Award size={20} />, text: 'Track unlimited activities' },
    { icon: <Target size={20} />, text: 'Set personalized goals' },
    { icon: <Heart size={20} />, text: 'Build lasting habits' },
  ];

  const testimonials = [
    {
      quote: "Best decision I've made for my productivity!",
      author: "Sarah J.",
      role: "Premium User"
    },
    {
      quote: "The habit tracking feature is genius!",
      author: "Mike T.",
      role: "Power User"
    }
  ];

  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.name) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    if (formData.interests.length === 0) {
      newErrors.interests = 'Please select at least one interest';
    }
    
    if (!formData.terms) {
      newErrors.terms = 'You must agree to the terms';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = (e) => {
    e.preventDefault(); // Prevent default form submission
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep2()) {
      return;
    }
    
    try {
      const result = await register(formData);
      if (result.success) {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Registration error:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'interests') {
      const newInterests = checked 
        ? [...formData.interests, value]
        : formData.interests.filter(i => i !== value);
      setFormData(prev => ({ ...prev, interests: newInterests }));
    } else {
      setFormData(prev => ({ 
        ...prev, 
        [name]: type === 'checkbox' ? checked : value 
      }));
    }
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleSocialLogin = (provider) => {
    toast.success(`${provider} login coming soon!`);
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
                Join 50k+ users
              </div>
            </div>

            <h1 className="showcase-title">
              Start Your<br />
              <span className="gradient-text">Journey Today</span>
            </h1>

            <p className="showcase-description">
              Create your free account and start transforming your daily life with our intelligent tracking system.
            </p>

            {/* Benefits List */}
            <div className="benefits-list">
              {benefits.map((benefit, index) => (
                <div key={index} className="benefit-item">
                  <div className="benefit-icon" style={{ background: 'rgba(67, 97, 238, 0.1)' }}>
                    {benefit.icon}
                  </div>
                  <span>{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* Social Proof */}
            <div className="social-proof">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="proof-card">
                  <p>"{testimonial.quote}"</p>
                  <div>
                    <strong>{testimonial.author}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress Steps */}
            <div className="registration-progress">
              <div className="progress-steps">
                <div className={`step ${step >= 1 ? 'active' : ''}`}>
                  <div className="step-number">1</div>
                  <div className="step-label">Account</div>
                </div>
                <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
                <div className={`step ${step >= 2 ? 'active' : ''}`}>
                  <div className="step-number">2</div>
                  <div className="step-label">Preferences</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="auth-form-container">
          <div className="form-card">
            <div className="form-header">
              <h2>Create Account</h2>
              <p>Join NEOCHECK today</p>
            </div>

            {/* Social Registration */}
            <div className="social-login-modern">
              <button 
                type="button"
                className="social-btn-modern google"
                onClick={() => handleSocialLogin('Google')}
              >
                <Chrome size={20} />
                <span>Google</span>
              </button>
              <button 
                type="button"
                className="social-btn-modern github"
                onClick={() => handleSocialLogin('GitHub')}
              >
                <Github size={20} />
                <span>GitHub</span>
              </button>
            </div>

            <div className="divider-modern">
              <span>or register with email</span>
            </div>

            {/* Registration Form */}
            {step === 1 ? (
              <form onSubmit={handleNextStep} className="auth-form-modern">
                <div className="input-group-modern">
                  <User className="input-icon" size={20} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? 'error' : ''}
                    required
                  />
                  {formData.name && !errors.name && (
                    <CheckCircle size={18} className="input-success" />
                  )}
                </div>
                {errors.name && <div className="error-message-modern">{errors.name}</div>}

                <div className="input-group-modern">
                  <Mail className="input-icon" size={20} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                    required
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
                    required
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

                <div className="input-group-modern">
                  <Lock className="input-icon" size={20} />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={errors.confirmPassword ? 'error' : ''}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle-modern"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.confirmPassword && <div className="error-message-modern">{errors.confirmPassword}</div>}

                <button type="submit" className="submit-btn-modern">
                  Continue <ArrowRight size={18} />
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="auth-form-modern">
                <div className="interests-section">
                  <label className="interests-label">Select your interests</label>
                  <div className="interests-grid">
                    {interests.map(interest => (
                      <label
                        key={interest.id}
                        className={`interest-chip ${formData.interests.includes(interest.id) ? 'selected' : ''}`}
                        style={{ borderColor: interest.color }}
                      >
                        <input
                          type="checkbox"
                          name="interests"
                          value={interest.id}
                          checked={formData.interests.includes(interest.id)}
                          onChange={handleChange}
                        />
                        <span className="interest-icon">{interest.icon}</span>
                        <span className="interest-label">{interest.label}</span>
                        {formData.interests.includes(interest.id) && (
                          <CheckCircle size={14} className="interest-checked" />
                        )}
                      </label>
                    ))}
                  </div>
                  {errors.interests && <div className="error-message-modern">{errors.interests}</div>}
                </div>

                <label className="checkbox-modern terms-checkbox">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                  />
                  <span className="checkbox-custom"></span>
                  <span className="checkbox-label">
                    I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>
                  </span>
                </label>
                {errors.terms && <div className="error-message-modern">{errors.terms}</div>}

                <div className="form-actions">
                  <button type="button" className="back-btn" onClick={handleBack}>
                    <ArrowLeft size={18} />
                    Back
                  </button>
                  <button 
                    type="submit" 
                    className={`submit-btn-modern ${loading ? 'loading' : ''}`}
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="spinner"></div>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                </div>
              </form>
            )}

            <div className="form-footer">
              <p>
                Already have an account? <Link to="/login">Sign in →</Link>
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

export default Register;