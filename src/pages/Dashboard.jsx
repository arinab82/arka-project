import React from 'react';
import { TrendingUp, Users, Folder, Clock, CheckCircle, AlertCircle, Calendar, MessageCircle, FileText, Target, GitBranch, Cloud } from 'lucide-react';

const Dashboard = ({ user }) => {
  const stats = [
    { icon: Folder, label: 'پروژه‌های فعال', value: '۱۲', change: '+۲', color: 'from-emerald-500 to-green-500' },
    { icon: CheckCircle, label: 'تسک‌های انجام شده', value: '۴۷', change: '+۸', color: 'from-blue-500 to-cyan-500' },
    { icon: Clock, label: 'در حال انجام', value: '۱۵', change: '-۳', color: 'from-amber-500 to-orange-500' },
    { icon: Users, label: 'اعضای تیم', value: '۸', change: '+۱', color: 'from-purple-500 to-pink-500' },
  ];

  const quickActions = [
    { icon: Plus, label: 'پروژه جدید', action: () => {}, color: 'bg-emerald-500/20 text-emerald-400' },
    { icon: Target, label: 'اسپرینت جدید', action: () => {}, color: 'bg-blue-500/20 text-blue-400' },
    { icon: GitBranch, label: 'مخزن جدید', action: () => {}, color: 'bg-purple-500/20 text-purple-400' },
    { icon: Cloud, label: 'استقرار جدید', action: () => {}, color: 'bg-amber-500/20 text-amber-400' },
  ];

  const recentActivities = [
    { user: 'محمد', action: 'تسک جدید ایجاد کرد', project: 'طراحی رابط کاربری', time: '۲ ساعت پیش', type: 'task' },
    { user: 'سارا', action: 'تسک را تکمیل کرد', project: 'توسعه بک‌اند', time: '۵ ساعت پیش', type: 'complete' },
    { user: 'علی', action: 'کامنت جدید گذاشت', project: 'بررسی عملکرد', time: '۱ روز پیش', type: 'comment' },
    { user: 'زهرا', action: 'پروژه جدید ساخت', project: 'سیستم گزارش‌گیری', time: '۲ روز پیش', type: 'project' },
  ];

  const projects = [
    { name: 'طراحی UI', progress: 75, deadline: '۲ روز دیگر', members: 4 },
    { name: 'توسعه API', progress: 45, deadline: '۵ روز دیگر', members: 3 },
    { name: 'تست سیستم', progress: 90, deadline: 'فردا', members: 2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر داشبورد */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-emerald-400 mb-2">
            سلام، {user?.name}!
          </h1>
          <p className="text-emerald-300">بررسی عملکرد و آمار پروژه‌ها</p>
        </div>

        {/* آمار */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300 hover:scale-105">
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

        {/* اقدامات سریع */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
          <h2 className="text-xl font-bold text-emerald-400 mb-4">اقدامات سریع</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className={`p-4 rounded-xl ${action.color} hover:scale-105 transition-all duration-300 text-center`}
              >
                <action.icon className="w-6 h-6 mx-auto mb-2" />
                <div className="text-sm font-medium">{action.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* محتوای اصلی */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* سمت چپ: فعالیت‌ها و پروژه‌ها */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* فعالیت‌های اخیر */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-emerald-400">فعالیت‌های اخیر</h2>
                <MessageCircle className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 space-x-reverse p-4 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-all duration-300">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'task' ? 'bg-blue-500/20' :
                      activity.type === 'complete' ? 'bg-green-500/20' :
                      activity.type === 'comment' ? 'bg-purple-500/20' : 'bg-emerald-500/20'
                    }`}>
                      <div className={`w-6 h-6 rounded-full ${
                        activity.type === 'task' ? 'bg-blue-500' :
                        activity.type === 'complete' ? 'bg-green-500' :
                        activity.type === 'comment' ? 'bg-purple-500' : 'bg-emerald-500'
                      }`}></div>
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-medium">
                        <span className="text-emerald-400">{activity.user}</span> {activity.action}
                      </div>
                      <div className="text-emerald-300 text-sm">{activity.project}</div>
                    </div>
                    <div className="text-emerald-500 text-sm">{activity.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* پروژه‌های فعال */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-emerald-400">پروژه‌های فعال</h2>
                <Folder className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="space-y-4">
                {projects.map((project, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-all duration-300">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                        <Folder className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <div className="text-white font-medium">{project.name}</div>
                        <div className="text-emerald-400 text-sm">{project.deadline}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 space-x-reverse">
                      <div className="text-right">
                        <div className="text-white font-medium">{project.progress}%</div>
                        <div className="text-emerald-400 text-sm">پیشرفت</div>
                      </div>
                      <div className="flex items-center space-x-1 space-x-reverse text-emerald-400">
                        <Users className="w-4 h-4" />
                        <span>{project.members}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* سمت راست: اطلاعات جانبی */}
          <div className="space-y-6">
            
            {/* اطلاعات کاربر */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <div className="flex items-center space-x-3 space-x-reverse mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{user?.avatar}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{user?.name}</h3>
                  <p className="text-emerald-400 text-sm">{user?.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-xl bg-emerald-500/10">
                  <div className="text-white font-bold">۱۲</div>
                  <div className="text-emerald-400 text-xs">پروژه</div>
                </div>
                <div className="p-3 rounded-xl bg-blue-500/10">
                  <div className="text-white font-bold">۴۷</div>
                  <div className="text-blue-400 text-xs">تسک</div>
                </div>
              </div>
            </div>

            {/* تقویم */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-emerald-400">امروز</h2>
                <Calendar className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">۲۸ بهمن</div>
              <div className="text-emerald-400">۱۴۰۲</div>
              <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <div className="text-amber-400 text-sm">جلسه تیم - ۱۰:۰۰ صبح</div>
              </div>
            </div>

            {/* وضعیت سیستم */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-emerald-400">وضعیت سیستم</h2>
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-300">پردازش</span>
                  <span className="text-green-400 font-medium">۲۵٪</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-300">حافظه</span>
                  <span className="text-amber-400 font-medium">۷۲٪</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-300">شبکه</span>
                  <span className="text-green-400 font-medium">پایدار</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-300">فضای ذخیره‌سازی</span>
                  <span className="text-green-400 font-medium">۶۵٪</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;