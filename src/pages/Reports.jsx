import React, { useState } from 'react';
import { TrendingUp, Users, Folder, Clock, Download, Filter, BarChart3, PieChart, Calendar } from 'lucide-react';

const Reports = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('month');

  const stats = [
    { label: 'کل پروژه‌ها', value: '۲۴', change: '+۳', icon: Folder, color: 'from-emerald-500 to-green-500' },
    { label: 'تسک‌های تکمیل شده', value: '۱۸۷', change: '+۱۲', icon: TrendingUp, color: 'from-blue-500 to-cyan-500' },
    { label: 'ساعات کاری', value: '۱,۲۴۰', change: '+۴۵', icon: Clock, color: 'from-purple-500 to-pink-500' },
    { label: 'اعضای فعال', value: '۸', change: '+۱', icon: Users, color: 'from-amber-500 to-orange-500' },
  ];

  const projects = [
    { name: 'طراحی رابط کاربری', progress: 85, tasks: 24, completed: 20, hours: 320 },
    { name: 'توسعه بک‌اند', progress: 60, tasks: 18, completed: 12, hours: 280 },
    { name: 'سیستم گزارش‌گیری', progress: 45, tasks: 15, completed: 8, hours: 180 },
    { name: 'بهینه‌سازی عملکرد', progress: 90, tasks: 12, completed: 11, hours: 150 },
    { name: 'تست نهایی', progress: 30, tasks: 8, completed: 3, hours: 90 },
  ];

  const teamPerformance = [
    { name: 'محمد', completed: 42, efficiency: 95, hours: 180 },
    { name: 'سارا', completed: 38, efficiency: 92, hours: 175 },
    { name: 'علی', completed: 35, efficiency: 88, hours: 170 },
    { name: 'زهرا', completed: 32, efficiency: 85, hours: 165 },
    { name: 'رضا', completed: 28, efficiency: 82, hours: 160 },
  ];

  const tabs = [
    { id: 'overview', label: 'نمای کلی', icon: BarChart3 },
    { id: 'projects', label: 'پروژه‌ها', icon: Folder },
    { id: 'team', label: 'تیم', icon: Users },
    { id: 'productivity', label: 'بهره‌وری', icon: TrendingUp },
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* چارت‌های خلاصه */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-700/30 rounded-2xl p-6">
          <h4 className="text-white font-bold mb-4">پیشرفت پروژه‌ها</h4>
          <div className="space-y-4">
            {projects.slice(0, 3).map((project, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-emerald-300 text-sm">{project.name}</span>
                  <span className="text-white font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-700/30 rounded-2xl p-6">
          <h4 className="text-white font-bold mb-4">کارایی تیم</h4>
          <div className="space-y-4">
            {teamPerformance.slice(0, 3).map((member, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-emerald-300 text-sm">{member.name}</span>
                  <span className="text-white font-medium">{member.efficiency}%</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${member.efficiency}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* جدول پروژه‌ها */}
      <div className="bg-gray-700/30 rounded-2xl p-6">
        <h4 className="text-white font-bold mb-4">پروژه‌های فعال</h4>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-emerald-800/30">
                <th className="text-right pb-3 text-emerald-400 font-medium">پروژه</th>
                <th className="text-right pb-3 text-emerald-400 font-medium">پیشرفت</th>
                <th className="text-right pb-3 text-emerald-400 font-medium">تسک‌ها</th>
                <th className="text-right pb-3 text-emerald-400 font-medium">ساعات</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, index) => (
                <tr key={index} className="border-b border-emerald-800/10 last:border-0">
                  <td className="py-3 text-white">{project.name}</td>
                  <td className="py-3">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <div className="w-16 bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-emerald-400 text-sm">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 text-emerald-400">{project.completed}/{project.tasks}</td>
                  <td className="py-3 text-emerald-400">{project.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="bg-gray-700/30 rounded-2xl p-6">
            <h4 className="text-white font-bold mb-4">{project.name}</h4>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-emerald-300 text-sm">پیشرفت</span>
                  <span className="text-white font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-2 rounded-xl bg-emerald-500/10">
                  <div className="text-white font-bold">{project.tasks}</div>
                  <div className="text-emerald-400 text-xs">کل تسک‌ها</div>
                </div>
                <div className="p-2 rounded-xl bg-blue-500/10">
                  <div className="text-white font-bold">{project.completed}</div>
                  <div className="text-blue-400 text-xs">تکمیل شده</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm text-emerald-400">
                <span>ساعات کاری</span>
                <span>{project.hours} ساعت</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTeam = () => (
    <div className="space-y-6">
      <div className="bg-gray-700/30 rounded-2xl p-6">
        <h4 className="text-white font-bold mb-4">عملکرد اعضای تیم</h4>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-emerald-800/30">
                <th className="text-right pb-3 text-emerald-400 font-medium">عضو تیم</th>
                <th className="text-right pb-3 text-emerald-400 font-medium">تسک‌های تکمیل شده</th>
                <th className="text-right pb-3 text-emerald-400 font-medium">کارایی</th>
                <th className="text-right pb-3 text-emerald-400 font-medium">ساعات کاری</th>
              </tr>
            </thead>
            <tbody>
              {teamPerformance.map((member, index) => (
                <tr key={index} className="border-b border-emerald-800/10 last:border-0">
                  <td className="py-3 text-white">{member.name}</td>
                  <td className="py-3 text-emerald-400">{member.completed}</td>
                  <td className="py-3">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <div className="w-16 bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                          style={{ width: `${member.efficiency}%` }}
                        ></div>
                      </div>
                      <span className="text-emerald-400 text-sm">{member.efficiency}%</span>
                    </div>
                  </td>
                  <td className="py-3 text-emerald-400">{member.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'projects': return renderProjects();
      case 'team': return renderTeam();
      case 'productivity': return renderOverview();
      default: return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">گزارشات</h1>
            <p className="text-emerald-300">تحلیل و بررسی عملکرد پروژه‌ها و تیم</p>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
            >
              <option value="week">هفته جاری</option>
              <option value="month">ماه جاری</option>
              <option value="quarter">سه‌ماهه</option>
              <option value="year">سال جاری</option>
            </select>
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105">
              <Download className="w-5 h-5" />
              <span>خروجی PDF</span>
            </button>
          </div>
        </div>

        {/* آمار */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className={`text-sm font-medium ${
                  stat.change.startsWith('+') ? 'text-green-400' : 'text-rose-400'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-emerald-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* تب‌ها و محتوا */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
          
          {/* تب‌ها */}
          <div className="flex space-x-4 space-x-reverse mb-6 border-b border-emerald-800/30">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 space-x-reverse pb-4 px-4 border-b-2 transition-all duration-300 ${
                    activeTab === tab.id 
                      ? 'border-emerald-500 text-emerald-400' 
                      : 'border-transparent text-emerald-300 hover:text-emerald-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* محتوای تب‌ها */}
          {renderContent()}

        </div>

      </div>
    </div>
  );
};

export default Reports;