import React from 'react';

export const Card = ({ 
  children, 
  className = '', 
  hover = true 
}) => {
  return (
    <div className={`
      bg-accent-800/50 backdrop-blur-md rounded-2xl border border-accent-700 p-6 transition-all duration-500
      ${hover ? 'hover:shadow-2xl hover:border-accent-600 hover:bg-accent-800/70' : ''}
      ${className}
    `}>
      {children}
    </div>
  );
};