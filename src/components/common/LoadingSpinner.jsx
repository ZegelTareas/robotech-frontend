import React from 'react';

const LoadingSpinner = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'spinner spinner-small',
    medium: 'spinner spinner-medium',
    large: 'spinner spinner-large'
  };

  return (
    <div className="flex justify-center items-center">
      <div className={sizeClasses[size]}></div>
    </div>
  );
};

export default LoadingSpinner;