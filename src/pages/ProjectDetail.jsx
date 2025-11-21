import React, { useState } from 'react';
import { ArrowLeft, Calendar, Users, FileText, MessageCircle, MoreVertical, CheckCircle, Clock, AlertCircle, Plus } from 'lucide-react';

const ProjectDetail = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('tasks');

  const project = {
    id: 1,
    name: 'طراحی رابط کاربری جدید',
    description: 'بازطراحی کامل رابط کاربری محصول اصلی با تمرکز بر تجربه کاربری بهتر',
    progress: 75,
    members: [
      { name: 'محمد', role: 'توسعه‌دهنده', avatar: 'م' },
      { name: 'سارا', role: 'طراح', avatar: 'س' },
      { name: 'علی', role: 'مدیر پروژه', avatar: 'ع' }
    ],
    deadline: '۱۴۰۲/۱۲/۱۵',
    status: 'در حال انجام'
  };

  const tasks = [
    { id: 1, title: 'طراحی صفحه اصلی', status: 'completed', assignee: 'سارا', dueDate: '۱۴۰۲/۱۱/۲۰' },
    { id: 2, title: 'پیاده‌سازی کامپوننت‌ها', status: 'in-progress', assignee: 'محمد', dueDate: '۱۴۰۲/۱۱/۲۵' },
    { id: 3, title: 'تست رابط کاربری', status: 'pending', assignee: 'علی', dueDate: '۱۴۰۲/۱۲/۰۵' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4 space-x-reverse">
            <button 
              onClick={onBack}
              className="p-2 rounded-xl hover:bg-emerald-900/50 transition-all duration-300"
            >
              <ArrowLeft className="w-6 h-6 text-emerald-400" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-emerald-400">{project.name}</h1>
              <p className="text-emerald-300">{project.description}</p>
            </div>
          </div>
          <button className="p-2 rounded-xl hover:bg-emerald-900/50 transition-all duration-300">
            <MoreVertical className="w-6 h-6 text-emerald-400" />
          </button>
        </div>

        {/* آمار پروژه */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{project.progress}%</div>
            <div className="text-emerald-400 text-sm">پیشرفت</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{tasks.length}</div>
            <div className="text-emerald-400 text-sm">تعداد تسک‌ها</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{project.members.length}</div>
            <div className="text-emerald-400 text-sm">اعضای تیم</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{project.deadline}</div>
            <div className="text-emerald-400 text-sm">ددلاین</div>
          </div>
        </div>

        {/* تب‌ها */}
        <div className="flex space-x-4 space-x-reverse mb-8 border-b border-emerald-800/30">
          {['tasks', 'team', 'files', 'discussion'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-4 border-b-2 transition-all duration-300 ${
                activeTab === tab 
                  ? 'border-emerald-500 text-emerald-400' 
                  : 'border-transparent text-emerald-300 hover:text-emerald-400'
              }`}
            >
              {tab === 'tasks' && 'تسک‌ها'}
              {tab === 'team' && 'اعضای تیم'}
              {tab === 'files' && 'فایل‌ها'}
              {tab === 'discussion' && 'گفتگو'}
            </button>
          ))}
        </div>

        {/* محتوای تب‌ها */}
        {activeTab === 'tasks' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-emerald-400">تسک‌های پروژه</h2>
              <button className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all duration-300 flex items-center space-x-2 space-x-reverse">
                <Plus className="w-4 h-4" />
                <span>تسک جدید</span>
              </button>
            </div>
            
            {tasks.map((task) => (
              <div key={task.id} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    {task.status === 'completed' && <CheckCircle className="w-5 h-5 text-green-500" />}
                    {task.status === 'in-progress' && <Clock className="w-5 h-5 text-amber-500" />}
                    {task.status === 'pending' && <AlertCircle className="w-5 h-5 text-rose-500" />}
                    <h3 className="text-lg font-medium text-white">{task.title}</h3>
                  </div>
                  <span className="text-emerald-400 text-sm">{task.dueDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-300 text-sm">واگذار شده به: {task.assignee}</span>
                  <button className="text-emerald-400 hover:text-emerald-300 text-sm transition-colors">
                    مشاهده جزییات
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'team' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.members.map((member, index) => (
              <div key={index} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{member.avatar}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                <p className="text-emerald-400 text-sm">{member.role}</p>
                <button className="mt-4 px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all duration-300 text-sm">
                  ارسال پیام
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default ProjectDetail;