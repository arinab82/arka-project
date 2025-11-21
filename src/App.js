import React, { useState, useEffect, useContext } from 'react';
import MainLayout from './components/Layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Tasks from './pages/Tasks';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Calendar from './pages/Calendar';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import Files from './pages/Files';
import TeamsManagement from './pages/TeamsManagement';
import Sprints from './pages/Sprints';
import Repositories from './pages/Repositories';
import Deployments from './pages/Deployments';
import Login from './pages/Login';
import ToastContainer from './components/Toast/ToastContainer';
import { AppContext, AppProvider } from './context/AppContext';
import { Rocket, ArrowLeft, Users, Folder, GitBranch, Cloud } from 'lucide-react';

// کامپوننت اصلی App
function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const { state } = useContext(AppContext);

  // چک کردن وضعیت لاگین از localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('arka-user');
    const savedLogin = localStorage.getItem('arka-login');
    
    if (savedUser && savedLogin === 'true') {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsLoggedIn(true);
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = (userData) => {
    const userInfo = {
      id: Date.now(),
      username: userData.username,
      name: userData.name || userData.username,
      email: userData.email,
      avatar: userData.username.charAt(0),
      role: userData.role || 'مدیر پروژه',
      department: userData.department || 'توسعه',
      joinDate: new Date().toLocaleDateString('fa-IR')
    };
    
    setUser(userInfo);
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
    
    // ذخیره در localStorage
    localStorage.setItem('arka-user', JSON.stringify(userInfo));
    localStorage.setItem('arka-login', 'true');
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCurrentPage('home');
    
    // پاک کردن از localStorage
    localStorage.removeItem('arka-user');
    localStorage.removeItem('arka-login');
  };

  const renderPage = () => {
    // اگر کاربر لاگین نکرده و در صفحه اصلی نیست، به صفحه اصلی برو
    if (!isLoggedIn && currentPage !== 'home' && currentPage !== 'login') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl animate-pulse mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold text-emerald-400 mb-4">لطفاً وارد شوید</h2>
            <button 
              onClick={() => setCurrentPage('login')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300"
            >
              ورود به سیستم
            </button>
          </div>
        </div>
      );
    }

    if (currentPage === 'login') {
      return <Login onLogin={handleLogin} onBackToHome={() => setCurrentPage('home')} />;
    }

    if (!isLoggedIn && currentPage !== 'home') {
      return <Login onLogin={handleLogin} onBackToHome={() => setCurrentPage('home')} />;
    }

    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'projects':
        return <Projects setCurrentPage={setCurrentPage} />;
      case 'project-detail':
        return <ProjectDetail onBack={() => setCurrentPage('projects')} />;
      case 'tasks':
        return <Tasks user={user} />;
      case 'teams':
        return <TeamsManagement user={user} />;
      case 'sprints':
        return <Sprints user={user} />;
      case 'repositories':
        return <Repositories user={user} />;
      case 'deployments':
        return <Deployments user={user} />;
      case 'profile':
        return <Profile user={user} />;
      case 'settings':
        return <Settings user={user} />;
      case 'calendar':
        return <Calendar user={user} />;
      case 'reports':
        return <Reports user={user} />;
      case 'notifications':
        return <Notifications user={user} />;
      case 'files':
        return <Files user={user} />;
      default:
        return (
          <div className="min-h-screen relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <div className="w-[800px] h-[800px] opacity-5 rotate-12 animate-pulse">
                <div className="w-full h-full bg-gradient-to-br from-emerald-500/20 via-green-500/10 to-teal-500/20 rounded-full blur-3xl"></div>
              </div>
            </div>

            <div className="relative z-20 min-h-screen flex items-center justify-center py-20">
              <div className="text-center max-w-5xl mx-auto px-6">
                
                <div className="flex justify-center mb-12">
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shadow-2xl shadow-emerald-500/25 animate-float">
                    <Rocket className="w-16 h-16 text-white" />
                  </div>
                </div>

                <h1 className="text-6xl md:text-7xl font-black mb-8 bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent leading-tight">
                  آرکا پرو
                </h1>

                <p className="text-2xl md:text-3xl text-emerald-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                  پلتفرم <span className="text-emerald-100 font-semibold">حرفه‌ای</span> مدیریت پروژه‌های برنامه‌نویسی
                </p>

                <div className="flex justify-center items-center space-x-6 mb-24 flex-wrap gap-4">
                  <button 
                    onClick={() => setCurrentPage('login')}
                    className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white text-lg font-semibold flex items-center space-x-3 space-x-reverse transition-all duration-500 hover:scale-105 shadow-2xl shadow-emerald-500/25 hover:shadow-emerald-400/40"
                  >
                    <Rocket className="w-5 h-5" />
                    <span>شروع کنید</span>
                  </button>
                  
                  {isLoggedIn && (
                    <button 
                      onClick={() => setCurrentPage('dashboard')}
                      className="px-8 py-4 rounded-2xl border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500/10 text-lg font-semibold transition-all duration-500 hover:scale-105"
                    >
                      مشاهده داشبورد
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
                  {[
                    { label: 'تیم‌های فعال', value: '۵۰+', icon: Users, color: 'from-emerald-500 to-green-500', desc: 'تیم‌های توسعه' },
                    { label: 'پروژه‌ها', value: '۲۰۰+', icon: Folder, color: 'from-blue-500 to-cyan-500', desc: 'پروژه‌های موفق' },
                    { label: 'کد رپوزیتوری', value: '۱۵۰+', icon: GitBranch, color: 'from-purple-500 to-pink-500', desc: 'مخازن کد' },
                    { label: 'استقرارها', value: '۱K+', icon: Cloud, color: 'from-orange-500 to-amber-500', desc: 'دپلوی موفق' },
                  ].map((item, index) => (
                    <div key={index} className="text-center group">
                      <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 transition-all duration-500 group-hover:scale-110 shadow-lg group-hover:shadow-xl shadow-emerald-500/25`}>
                        <item.icon className="w-10 h-10 text-white" />
                      </div>
                      <div className="text-2xl font-bold mb-2 text-emerald-300">
                        {item.value}
                      </div>
                      <div className="text-emerald-400 font-medium mb-1">{item.label}</div>
                      <div className="text-emerald-500 text-sm">{item.desc}</div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        );
    }
  };

  if (currentPage === 'login') {
    return renderPage();
  }

  return (
    <>
      <MainLayout 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onLogout={handleLogout}
        user={user}
        isLoggedIn={isLoggedIn}
      >
        {renderPage()}
      </MainLayout>
      <ToastContainer />
    </>
  );
}

// کامپوننت اصلی که با Context پیچیده شده
function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;