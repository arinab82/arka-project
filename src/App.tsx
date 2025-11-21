import React from 'react';
import { ThemeProvider } from './context/ThemeContext'; // اگر .jsx ساختیم

function App() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        {/* هدر */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 space-x-reverse mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">آ</span>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-br from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              آرکا
            </h1>
          </div>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            مدیریت پروژه‌ها با لمس هنر و تکنولوژی
          </p>
        </header>

        {/* محتوای اصلی */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* کارت‌های نمونه */}
          {[
            { title: 'پروژه جدید', desc: 'یه پروژه تازه شروع کن', color: 'from-blue-500 to-purple-500' },
            { title: 'تسک‌های امروز', desc: 'کارهای امروز رو ببین', color: 'from-green-500 to-blue-500' },
            { title: 'تیم ما', desc: 'هم‌تیمی‌ها رو مدیریت کن', color: 'from-purple-500 to-pink-500' },
          ].map((item, index) => (
            <div key={index} className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-lg border border-neutral-200 dark:border-neutral-700 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                <span className="text-white font-bold">{index + 1}</span>
              </div>
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-neutral-200 mb-2">
                {item.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* دکمه اقدام */}
        <div className="text-center mt-12">
          <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95">
            شروع کن! 🚀
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;