import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 flex items-center justify-center">
      <div className="text-center">
        {/* انیمیشن بانمک */}
        <div className="relative mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl animate-bounce mx-auto"></div>
          <div className="w-4 h-4 bg-white rounded-full absolute top-2 left-1/2 transform -translate-x-1/2 animate-pulse"></div>
        </div>
        
        {/* متن ساده */}
        <div className="text-emerald-400 text-lg">در حال بارگذاری...</div>
      </div>
    </div>
  );
};

export default LoadingSpinner;