import React, { useState, useEffect } from 'react';
import { Calendar, Target, Users, Clock, Plus, MoreVertical, Play, Pause, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockSprints } from '../data/professionalData';

const Sprints = ({ user }) => {
  const { state, dispatch } = useApp();
  const [sprints, setSprints] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newSprint, setNewSprint] = useState({
    name: '',
    projectId: '',
    startDate: '',
    endDate: '',
    goal: ''
  });

  useEffect(() => {
    // لود فوری بدون simulateLoading
    setSprints(mockSprints);
    dispatch({ type: 'SET_SPRINTS', payload: mockSprints });
  }, [dispatch]);

  const handleCreateSprint = (e) => {
    e.preventDefault();
    const sprint = {
      id: Date.now(),
      ...newSprint,
      velocity: 0,
      completedPoints: 0,
      status: 'planned',
      createdAt: new Date().toLocaleDateString('fa-IR')
    };

    // اضافه کردن فوری
    setSprints(prev => [...prev, sprint]);
    dispatch({ type: 'CREATE_SPRINT', payload: sprint });
    setNewSprint({ name: '', projectId: '', startDate: '', endDate: '', goal: '' });
    setShowCreateForm(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/20 text-emerald-400';
      case 'completed': return 'bg-green-500/20 text-green-400';
      case 'planned': return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getProgressPercentage = (sprint) => {
    return Math.round((sprint.completedPoints / sprint.velocity) * 100) || 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">اسپرینت‌ها</h1>
            <p className="text-emerald-300">مدیریت چرخه‌های توسعه agile ({sprints.length} اسپرینت)</p>
          </div>
          <button 
            onClick={() => setShowCreateForm(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>ایجاد اسپرینت</span>
          </button>
        </div>

        {/* فرم ایجاد اسپرینت */}
        {showCreateForm && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
            <h3 className="text-xl font-bold text-emerald-400 mb-4">ایجاد اسپرینت جدید</h3>
            <form onSubmit={handleCreateSprint} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="نام اسپرینت"
                  value={newSprint.name}
                  onChange={(e) => setNewSprint({...newSprint, name: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <select
                  value={newSprint.projectId}
                  onChange={(e) => setNewSprint({...newSprint, projectId: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
                  required
                >
                  <option value="">انتخاب پروژه</option>
                  <option value="1">سیستم مدیریت مشتریان</option>
                  <option value="2">اپلیکیشن موبایل فروشگاه</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="تاریخ شروع (۱۴۰۲/۱۱/۲۰)"
                  value={newSprint.startDate}
                  onChange={(e) => setNewSprint({...newSprint, startDate: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <input
                  type="text"
                  placeholder="تاریخ پایان (۱۴۰۲/۱۲/۰۵)"
                  value={newSprint.endDate}
                  onChange={(e) => setNewSprint({...newSprint, endDate: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
              </div>

              <textarea
                placeholder="هدف اسپرینت"
                value={newSprint.goal}
                onChange={(e) => setNewSprint({...newSprint, goal: e.target.value})}
                rows="3"
                className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300 resize-none"
                required
              />

              <div className="flex items-center space-x-3 space-x-reverse">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300"
                >
                  ایجاد اسپرینت
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-6 py-3 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-all duration-300"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        )}

        {/* لیست اسپرینت‌ها */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {sprints.map((sprint) => (
            <div key={sprint.id} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300">
              
              {/* هدر اسپرینت */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="p-2 rounded-xl bg-emerald-500/20">
                    <Target className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{sprint.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(sprint.status)}`}>
                        {sprint.status === 'active' ? 'فعال' : 
                         sprint.status === 'completed' ? 'تکمیل شده' : 'برنامه‌ریزی شده'}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
                  <MoreVertical className="w-5 h-5 text-emerald-500" />
                </button>
              </div>

              {/* هدف اسپرینت */}
              <p className="text-emerald-300 text-sm mb-4 leading-relaxed">
                {sprint.goal}
              </p>

              {/* پیشرفت */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-emerald-400 mb-2">
                  <span>پیشرفت</span>
                  <span>{getProgressPercentage(sprint)}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${getProgressPercentage(sprint)}%` }}
                  ></div>
                </div>
              </div>

              {/* آمار */}
              <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                <div className="p-2 rounded-xl bg-blue-500/10">
                  <div className="text-white font-bold">{sprint.velocity}</div>
                  <div className="text-blue-400 text-xs">سرعت</div>
                </div>
                <div className="p-2 rounded-xl bg-green-500/10">
                  <div className="text-white font-bold">{sprint.completedPoints}</div>
                  <div className="text-green-400 text-xs">تکمیل شده</div>
                </div>
                <div className="p-2 rounded-xl bg-amber-500/10">
                  <div className="text-white font-bold">{sprint.velocity - sprint.completedPoints}</div>
                  <div className="text-amber-400 text-xs">باقی‌مانده</div>
                </div>
              </div>

              {/* اطلاعات زمان */}
              <div className="flex items-center justify-between pt-4 border-t border-emerald-800/30 text-sm text-emerald-400">
                <div className="flex items-center space-x-1 space-x-reverse">
                  <Calendar className="w-4 h-4" />
                  <span>{sprint.startDate} - {sprint.endDate}</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  {sprint.status === 'active' && (
                    <button className="p-1 rounded-lg hover:bg-emerald-500/20 transition-colors">
                      <Pause className="w-4 h-4" />
                    </button>
                  )}
                  {sprint.status === 'planned' && (
                    <button className="p-1 rounded-lg hover:bg-emerald-500/20 transition-colors">
                      <Play className="w-4 h-4" />
                    </button>
                  )}
                  {sprint.status === 'completed' && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Sprints;