import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X, AlertTriangle } from 'lucide-react';

const Toast = ({ notification, onClose }) => {
  const { id, type, message, timestamp } = notification;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 5000);

    return () => clearTimeout(timer);
  }, [id, onClose]);

  const getToastConfig = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-green-500/20',
          border: 'border-green-500/30',
          icon: CheckCircle,
          iconColor: 'text-green-400'
        };
      case 'error':
        return {
          bg: 'bg-rose-500/20',
          border: 'border-rose-500/30',
          icon: AlertCircle,
          iconColor: 'text-rose-400'
        };
      case 'warning':
        return {
          bg: 'bg-amber-500/20',
          border: 'border-amber-500/30',
          icon: AlertTriangle,
          iconColor: 'text-amber-400'
        };
      case 'info':
        return {
          bg: 'bg-blue-500/20',
          border: 'border-blue-500/30',
          icon: Info,
          iconColor: 'text-blue-400'
        };
      default:
        return {
          bg: 'bg-gray-500/20',
          border: 'border-gray-500/30',
          icon: Info,
          iconColor: 'text-gray-400'
        };
    }
  };

  const config = getToastConfig();
  const Icon = config.icon;

  return (
    <div className={`${config.bg} border ${config.border} rounded-xl p-4 backdrop-blur-lg shadow-lg mb-2 animate-in slide-in-from-right-full duration-500`}>
      <div className="flex items-start space-x-3 space-x-reverse">
        <Icon className={`w-5 h-5 mt-0.5 ${config.iconColor}`} />
        <div className="flex-1">
          <p className="text-white text-sm font-medium">{message}</p>
          <p className="text-emerald-400 text-xs mt-1">{timestamp}</p>
        </div>
        <button
          onClick={() => onClose(id)}
          className="p-1 rounded-lg hover:bg-black/20 transition-colors"
        >
          <X className="w-4 h-4 text-emerald-400" />
        </button>
      </div>
    </div>
  );
};

export default Toast;