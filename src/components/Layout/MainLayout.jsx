import React, { useState } from 'react';
import { 
  Search, Bell, User, Plus, Menu, X, Grid, BarChart3, Users, 
  LogOut, Settings, Calendar, FileText, MessageCircle, Code, 
  GitBranch, Cloud, Target, Folder
} from 'lucide-react';

const MainLayout = ({ children, currentPage, setCurrentPage, onLogout, user, isLoggedIn }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [backdropStage, setBackdropStage] = useState(0);

  const handleMenuOpen = () => {
    setIsMenuOpen(true);
    setBackdropStage(1);
    setTimeout(() => setBackdropStage(2), 100);
  };

  const handleMenuClose = () => {
    setBackdropStage(1);
    setTimeout(() => {
      setIsMenuOpen(false);
      setBackdropStage(0);
    }, 400);
  };

  const menuItems = [
    { 
      icon: BarChart3, 
      label: 'داشبورد', 
      active: currentPage === 'dashboard',
      action: () => setCurrentPage('dashboard')
    },
    { 
      icon: Folder, 
      label: 'پروژه‌ها', 
      active: currentPage === 'projects',
      action: () => setCurrentPage('projects')
    },
    { 
      icon: Users, 
      label: 'تسک‌ها', 
      active: currentPage === 'tasks',
      action: () => setCurrentPage('tasks')
    },
    { 
      icon: Target, 
      label: 'اسپرینت‌ها', 
      active: currentPage === 'sprints',
      action: () => setCurrentPage('sprints')
    },
    { 
      icon: Users, 
      label: 'مدیریت تیم‌ها', 
      active: currentPage === 'teams',
      action: () => setCurrentPage('teams')
    },
    { 
      icon: GitBranch, 
      label: 'مخازن کد', 
      active: currentPage === 'repositories',
      action: () => setCurrentPage('repositories')
    },
    { 
      icon: Cloud, 
      label: 'استقرارها', 
      active: currentPage === 'deployments',
      action: () => setCurrentPage('deployments')
    },
    { 
      icon: Calendar, 
      label: 'تقویم', 
      active: currentPage === 'calendar',
      action: () => setCurrentPage('calendar')
    },
    { 
      icon: FileText, 
      label: 'گزارشات', 
      active: currentPage === 'reports',
      action: () => setCurrentPage('reports')
    },
    { 
      icon: MessageCircle, 
      label: 'اعلان‌ها', 
      active: currentPage === 'notifications',
      action: () => setCurrentPage('notifications')
    },
    { 
      icon: FileText, 
      label: 'فایل‌ها', 
      active: currentPage === 'files',
      action: () => setCurrentPage('files')
    },
    { 
      icon: User, 
      label: 'پروفایل', 
      active: currentPage === 'profile',
      action: () => setCurrentPage('profile')
    },
    { 
      icon: Settings, 
      label: 'تنظیمات', 
      active: currentPage === 'settings',
      action: () => setCurrentPage('settings')
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900" dir="rtl">
      
      {/* هدر */}
      <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-emerald-800/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            
            {/* سمت راست: منو همبرگری و نام کاربری */}
            <div className="flex items-center space-x-4 space-x-reverse">
              <button 
                onClick={handleMenuOpen}
                className="p-3 rounded-xl hover:bg-emerald-900/50 transition-all duration-300 hover:scale-110 group"
              >
                <Menu className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300" />
              </button>
              
              {/* نمایش نام کاربری و نقش */}
              {user && (
                <div className="flex items-center space-x-2 space-x-reverse text-emerald-300">
                  <span>خوش آمدید،</span>
                  <span className="font-semibold text-emerald-400">{user.name}</span>
                  <span className="text-sm bg-emerald-500/20 px-2 py-1 rounded-lg text-emerald-400">
                    {user.role}
                  </span>
                </div>
              )}
            </div>

            {/* سمت چپ: اقدامات */}
            <div className="flex items-center space-x-4 space-x-reverse">
              
              {/* جستجو */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
                <input
                  type="text"
                  placeholder="جستجو..."
                  className="w-56 rounded-xl py-3 pl-12 pr-4 text-sm border border-emerald-800 bg-emerald-900/30 text-emerald-100 placeholder-emerald-500 focus:bg-emerald-900/50 focus:border-emerald-500 transition-all duration-500"
                />
              </div>

              {/* دکمه‌ها */}
              <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-500 hover:scale-105 shadow-lg hover:shadow-emerald-500/25">
                <Plus className="w-5 h-5" />
                <span>ساخت</span>
              </button>

              <button 
                onClick={() => setCurrentPage('notifications')}
                className="p-3 rounded-xl hover:bg-emerald-900/50 transition-all duration-500 relative hover:scale-110 group"
              >
                <Bell className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-gray-900"></span>
              </button>

              <button 
                onClick={() => setCurrentPage('profile')}
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center hover:scale-105 transition-all duration-500 shadow-lg hover:shadow-emerald-500/25"
              >
                {user?.avatar ? (
                  <span className="text-white font-bold text-lg">{user.avatar}</span>
                ) : (
                  <User className="w-6 h-6 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* منو با انیمیشن پیشرفته */}
      <div className={`fixed inset-0 z-40 transition-all duration-500 ${
        isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        
        {/* بک‌گراند با انیمیشن مرحله‌ای */}
        <div 
          className={`absolute inset-0 transition-all duration-500 ease-in-out ${
            backdropStage === 2 
              ? 'backdrop-blur-xl bg-emerald-950/40' 
              : backdropStage === 1
              ? 'backdrop-blur-md bg-emerald-950/20'
              : 'backdrop-blur-0 bg-transparent'
          }`}
          onClick={handleMenuClose}
        />
        
        {/* منو با انیمیشن اسلاید */}
        <div className={`absolute right-0 top-0 h-full w-80 bg-gradient-to-b from-gray-900 to-emerald-950/90 backdrop-blur-2xl shadow-2xl transform transition-all duration-500 ease-out ${
          isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}>
          
          {/* هدر منو */}
          <div className="flex flex-col items-center justify-center p-6 border-b border-emerald-800/50 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center mb-4">
              {user?.avatar ? (
                <span className="text-white font-bold text-2xl">{user.avatar}</span>
              ) : (
                <User className="w-8 h-8 text-white" />
              )}
            </div>
            <h2 className="text-2xl font-bold text-emerald-400 mb-2 w-full text-center">{user?.name || 'کاربر'}</h2>
            <p className="text-emerald-300 text-lg w-full text-center">{user?.role || 'مدیر توسعه'}</p>
            <p className="text-emerald-400 text-sm mt-1 w-full text-center">{user?.department || 'تیم فنی'}</p>
          </div>

          {/* آیتم‌های منو */}
          <nav className="p-6">
            <div className="space-y-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    item.action();
                    handleMenuClose();
                  }}
                  className={`flex items-center space-x-3 space-x-reverse w-full p-4 rounded-xl text-right transition-all duration-500 transform ${
                    isMenuOpen 
                      ? 'translate-x-0 opacity-100' 
                      : 'translate-x-8 opacity-0'
                  } ${
                    item.active 
                      ? 'bg-emerald-500/20 text-emerald-300 border-r-2 border-emerald-500' 
                      : 'text-emerald-200 hover:bg-emerald-900/50 hover:text-white'
                  }`}
                  style={{ 
                    transitionDelay: isMenuOpen 
                      ? `${index * 80 + 200}ms` 
                      : '0ms' 
                  }}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-base font-medium">{item.label}</span>
                </button>
              ))}
              
              {/* دکمه خروج */}
              {isLoggedIn && (
                <button
                  onClick={() => {
                    onLogout();
                    handleMenuClose();
                  }}
                  className="flex items-center space-x-3 space-x-reverse w-full p-4 rounded-xl text-right transition-all duration-500 transform text-rose-400 hover:bg-rose-900/50 hover:text-rose-300 mt-4"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="text-base font-medium">خروج</span>
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>

      <main className="flex-1">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;