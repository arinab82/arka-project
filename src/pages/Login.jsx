import React, { useState } from 'react';
import { Rocket, Eye, EyeOff, Mail, Lock, ArrowRight, User, Shield } from 'lucide-react';
import { userRoles } from '../data/professionalData';

const Login = ({ onLogin, onBackToHome }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    role: userRoles.PROJECT_MANAGER,
    department: 'توسعه'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 flex items-center justify-center p-4">
      
      {/* دکمه برگشت به صفحه اصلی */}
      <button 
        onClick={onBackToHome}
        className="absolute top-6 right-6 text-emerald-400 hover:text-emerald-300 transition-colors duration-300 flex items-center space-x-2 space-x-reverse"
      >
        <ArrowRight className="w-5 h-5 rotate-180" />
        <span>بازگشت به صفحه اصلی</span>
      </button>

      <div className="w-full max-w-md">
        
        {/* کارت لاگین */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-3xl p-8 border border-emerald-800/30 shadow-2xl">
          
          {/* لوگو و عنوان */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Rocket className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">
              {isSignUp ? 'ثبت نام در آرکا پرو' : 'خوش آمدید'}
            </h1>
            <p className="text-emerald-300">
              {isSignUp ? 'حساب کاربری حرفه‌ای ایجاد کنید' : 'وارد پلتفرم مدیریت پروژه شوید'}
            </p>
          </div>

          {/* فرم */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* نام کاربری */}
            <div className="space-y-2">
              <label className="text-emerald-300 text-sm font-medium">نام کاربری</label>
              <div className="relative">
                <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="username"
                  className="w-full rounded-xl py-4 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
              </div>
            </div>

            {/* نام کامل (فقط برای ثبت نام) */}
            {isSignUp && (
              <div className="space-y-2">
                <label className="text-emerald-300 text-sm font-medium">نام کامل</label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="نام و نام خانوادگی"
                    className="w-full rounded-xl py-4 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                    required
                  />
                </div>
              </div>
            )}

            {/* ایمیل */}
            <div className="space-y-2">
              <label className="text-emerald-300 text-sm font-medium">ایمیل</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="email@example.com"
                  className="w-full rounded-xl py-4 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
              </div>
            </div>

            {/* نقش کاربری (فقط برای ثبت نام) */}
            {isSignUp && (
              <div className="space-y-2">
                <label className="text-emerald-300 text-sm font-medium">نقش سازمانی</label>
                <div className="relative">
                  <Shield className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full rounded-xl py-4 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
                  >
                    {Object.values(userRoles).map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* رمز عبور */}
            <div className="space-y-2">
              <label className="text-emerald-300 text-sm font-medium">رمز عبور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full rounded-xl py-4 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-500 hover:text-emerald-400 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* گزینه‌های اضافی (فقط برای لاگین) */}
            {!isSignUp && (
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 space-x-reverse">
                  <input type="checkbox" className="rounded border-emerald-500 bg-gray-700 text-emerald-500 focus:ring-emerald-500" />
                  <span className="text-emerald-300 text-sm">مرا به خاطر بسپار</span>
                </label>
                <button type="button" className="text-emerald-400 hover:text-emerald-300 text-sm transition-colors">
                  رمز عبور را فراموش کرده‌اید؟
                </button>
              </div>
            )}

            {/* دکمه ارسال */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
            >
              {isSignUp ? 'ثبت نام' : 'ورود به سیستم'}
            </button>

          </form>

          {/* تغییر بین لاگین و ثبت نام */}
          <div className="text-center mt-6 pt-6 border-t border-emerald-800/30">
            <p className="text-emerald-300">
              {isSignUp ? 'حساب کاربری دارید؟' : 'حساب کاربری ندارید؟'}{' '}
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
              >
                {isSignUp ? 'وارد شوید' : 'ثبت نام کنید'}
              </button>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Login;