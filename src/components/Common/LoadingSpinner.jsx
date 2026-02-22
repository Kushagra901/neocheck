import React from 'react';

const LoadingSpinner = ({ fullScreen = false }) => {
  const style = fullScreen ? {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    width: '100%'
  } : {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
    width: '100%'
  };

  return (
    <div style={style}>
      <div className="spinner"></div>
    </div>
  );
};

export default LoadingSpinner;