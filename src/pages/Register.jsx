import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, Calendar, Award, Target, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const Register = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    dob: '',
    interests: [],
    terms: false
  });
  
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const interests = [
    { id: 'work', label: 'Work', icon: '💼' },
    { id: 'fitness', label: 'Fitness', icon: '💪' },
    { id: 'learning', label: 'Learning', icon: '📚' },
    { id: 'wellness', label: 'Wellness', icon: '🧘' },
    { id: 'social', label: 'Social', icon: '👥' },
    { id: 'health', label: 'Health', icon: '❤️' },
  ];

  const calculatePasswordStrength = (pass) => {
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[^A-Za-z0-9]/.test(pass)) strength++;
    setPasswordStrength(strength);
  };

  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.name) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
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
    
    if (formData.phone && !/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number (10 digits)';
    }
    
    if (!formData.terms) {
      newErrors.terms = 'You must accept the terms';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep2()) return;
    
    const result = await register(formData);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'password') {
      calculatePasswordStrength(value);
    }
    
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
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-bg" />
      
      <div className="auth-split">
        {/* Brand Side */}
        <div className="auth-brand">
          <div className="brand-content">
            <div className="brand-logo">
              <Award size={32} />
              <span>NEOCHECK</span>
            </div>
            
            <h1 className="brand-title">
              Start Your<br />Journey Today
            </h1>
            
            <p className="brand-description">
              Join thousands of users who have transformed their daily lives with NEOCHECK.
            </p>

            <div className="brand-features">
              <div className="feature-item">
                <div className="feature-icon">📈</div>
                <div className="feature-text">
                  <h4>Track Progress</h4>
                  <p>Watch your productivity soar</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">🏆</div>
                <div className="feature-text">
                  <h4>Earn Achievements</h4>
                  <p>Unlock badges as you grow</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">🤝</div>
                <div className="feature-text">
                  <h4>Join Community</h4>
                  <p>Connect with like-minded people</p>
                </div>
              </div>
            </div>
          </div>

          <div className="stats-mini" style={{ 
            background: 'rgba(255,255,255,0.1)', 
            borderRadius: '1rem', 
            padding: '1.5rem',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700 }}>10K+</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Active Users</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700 }}>50K+</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Tasks Done</div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="auth-form-side">
          <div className="auth-header">
            <h2>Create Account</h2>
            <p>Join NEOCHECK today</p>
          </div>

          {/* Progress Steps */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ 
              display: 'flex', 
              gap: '0.5rem',
              marginBottom: '0.5rem'
            }}>
              <div style={{ 
                flex: 1,
                height: '4px',
                background: step >= 1 ? 'var(--primary)' : 'var(--border)',
                borderRadius: '2px',
                transition: 'background 0.3s'
              }} />
              <div style={{ 
                flex: 1,
                height: '4px',
                background: step >= 2 ? 'var(--primary)' : 'var(--border)',
                borderRadius: '2px',
                transition: 'background 0.3s'
              }} />
            </div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              fontSize: '0.875rem',
              color: 'var(--text-light)'
            }}>
              <span>Account</span>
              <span>Profile</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {step === 1 && (
              <>
                <div className="input-wrapper">
                  <User className="input-icon" size={20} />
                  <input
                    type="text"
                    name="name"
                    className={`input-field ${errors.name ? 'error' : ''}`}
                    placeholder="Full name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                {errors.name && <div className="error-message">{errors.name}</div>}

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
                
                {formData.password && (
                  <div className="password-strength">
                    <div className="strength-bars">
                      {[1, 2, 3, 4].map(i => (
                        <div
                          key={i}
                          className={`strength-bar ${i <= passwordStrength ? 'active' : ''}`}
                        />
                      ))}
                    </div>
                    <div className="strength-text">
                      {passwordStrength === 0 && 'Very Weak'}
                      {passwordStrength === 1 && 'Weak'}
                      {passwordStrength === 2 && 'Fair'}
                      {passwordStrength === 3 && 'Good'}
                      {passwordStrength === 4 && 'Strong'}
                    </div>
                  </div>
                )}

                <div className="input-wrapper">
                  <Lock className="input-icon" size={20} />
                  <input
                    type="password"
                    name="confirmPassword"
                    className={`input-field ${errors.confirmPassword ? 'error' : ''}`}
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
                {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}

                <button 
                  type="button" 
                  className="auth-btn"
                  onClick={handleNextStep}
                >
                  Continue →
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="input-wrapper">
                  <Phone className="input-icon" size={20} />
                  <input
                    type="tel"
                    name="phone"
                    className={`input-field ${errors.phone ? 'error' : ''}`}
                    placeholder="Phone number (optional)"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                {errors.phone && <div className="error-message">{errors.phone}</div>}

                <div className="input-wrapper">
                  <Calendar className="input-icon" size={20} />
                  <input
                    type="date"
                    name="dob"
                    className="input-field"
                    placeholder="Date of birth"
                    value={formData.dob}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                    Select your interests:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    {interests.map(interest => (
                      <label key={interest.id} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        padding: '0.5rem',
                        border: '2px solid var(--border)',
                        borderRadius: 'var(--radius-sm)',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        background: formData.interests.includes(interest.id) ? 'rgba(67, 97, 238, 0.1)' : 'transparent',
                        borderColor: formData.interests.includes(interest.id) ? 'var(--primary)' : 'var(--border)'
                      }}>
                        <input
                          type="checkbox"
                          name="interests"
                          value={interest.id}
                          checked={formData.interests.includes(interest.id)}
                          onChange={handleChange}
                          style={{ display: 'none' }}
                        />
                        <span>{interest.icon}</span>
                        <span style={{ fontSize: '0.9rem' }}>{interest.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <label className="checkbox-label" style={{ marginBottom: '1rem' }}>
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                  />
                  I agree to the <Link to="/terms" style={{ color: 'var(--primary)' }}>Terms of Service</Link> and <Link to="/privacy" style={{ color: 'var(--primary)' }}>Privacy Policy</Link>
                </label>
                {errors.terms && <div className="error-message">{errors.terms}</div>}

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    type="button" 
                    className="btn btn-outline"
                    onClick={() => setStep(1)}
                    style={{ flex: 1 }}
                  >
                    ← Back
                  </button>
                  
                  <button 
                    type="submit" 
                    className={`auth-btn ${loading ? 'loading' : ''}`}
                    disabled={loading}
                    style={{ flex: 2 }}
                  >
                    {loading ? 'Creating account...' : 'Create Account'}
                  </button>
                </div>
              </>
            )}
          </form>

          <div className="auth-footer">
            Already have an account? 
            <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;