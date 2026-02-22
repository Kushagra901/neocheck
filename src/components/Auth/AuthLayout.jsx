import React from 'react';
import { Link } from 'react-router-dom';

const AuthLayout = ({ children, title, subtitle, alternateText, alternateLink, alternateTo }) => {
  return (
    <div className="auth-container">
      <div className="auth-bg-animation" />
      
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo">NEOCHECK</span>
          <h1 className="auth-title">{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>
        </div>

        {children}

        {alternateText && alternateLink && (
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <span style={{ color: 'var(--text-light)' }}>{alternateText} </span>
            <Link to={alternateTo} className="auth-link">
              {alternateLink}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthLayout;