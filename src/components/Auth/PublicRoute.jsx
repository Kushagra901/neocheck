import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import LoadingSpinner from '../Common/LoadingSpinner.jsx';

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  // If already authenticated, redirect to dashboard
  if (user) {
    console.log('Already authenticated, redirecting to dashboard');
    return <Navigate to="/dashboard" replace />;
  }

  // If not authenticated, show public page (login/register)
  console.log('Not authenticated, showing public page');
  return (
    <div className="public-route">
      {children}
    </div>
  );
};

export default PublicRoute;