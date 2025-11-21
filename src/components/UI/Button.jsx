import React from 'react';

export const Button = ({ 
  children, 
  size = 'normal', 
  variant = 'primary',
  icon: Icon, 
  onClick, 
  className = '',
  disabled = false,
  type = 'button'
}) => {
  
  const baseClass = 'rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const sizeClass = {
    normal: 'px-5 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  const variantClass = {
    primary: 'bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white hover:scale-105',
    secondary: 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/30',
    danger: 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 border border-rose-500/30'
  };

  return (
    <button
      type={type}
      className={`${baseClass} ${sizeClass[size]} ${variantClass[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span>{children}</span>
    </button>
  );
};

export default Button;