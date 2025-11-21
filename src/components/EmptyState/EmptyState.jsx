import React from 'react';

const EmptyState = ({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  onAction,
  type = 'default'
}) => {
  const getColors = () => {
    switch (type) {
      case 'project':
        return {
          bg: 'bg-emerald-500/20',
          icon: 'text-emerald-400',
          text: 'text-emerald-300'
        };
      case 'task':
        return {
          bg: 'bg-blue-500/20',
          icon: 'text-blue-400',
          text: 'text-blue-300'
        };
      case 'team':
        return {
          bg: 'bg-purple-500/20',
          icon: 'text-purple-400',
          text: 'text-purple-300'
        };
      default:
        return {
          bg: 'bg-gray-500/20',
          icon: 'text-gray-400',
          text: 'text-gray-300'
        };
    }
  };

  const colors = getColors();

  return (
    <div className="text-center py-12">
      <div className={`w-20 h-20 rounded-2xl ${colors.bg} flex items-center justify-center mx-auto mb-6`}>
        {Icon && <Icon className={`w-10 h-10 ${colors.icon}`} />}
      </div>
      <h3 className={`text-xl font-bold ${colors.icon} mb-3`}>{title}</h3>
      <p className={`${colors.text} mb-6 max-w-md mx-auto leading-relaxed`}>{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300 hover:scale-105"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;