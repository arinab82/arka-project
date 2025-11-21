import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, AlertCircle, Plus, Search, Filter, Users, Calendar, MoreVertical } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockTasks } from '../data/professionalData';

const Tasks = ({ user }) => {
  const { state, dispatch } = useApp();
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  
  // لود تسک‌ها از professionalData
  useEffect(() => {
    dispatch({ type: 'SET_TASKS', payload: mockTasks });
    setTasks(mockTasks);
  }, [dispatch]);

  const filters = [
    { key: 'all', label: 'همه تسک‌ها', count: tasks.length },
    { key: 'pending', label: 'در انتظار', count: tasks.filter(t => t.status === 'pending').length },
    { key: 'in-progress', label: 'در حال انجام', count: tasks.filter(t => t.status === 'in-progress').length },
    { key: 'completed', label: 'انجام شده', count: tasks.filter(t => t.status === 'completed').length },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress': return <Clock className="w-5 h-5 text-amber-500" />;
      case 'pending': return <AlertCircle className="w-5 h-5 text-rose-500" />;
      default: return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      case 'medium': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'low': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const filteredTasks = activeFilter === 'all' 
    ? tasks 
    : tasks.filter(task => task.status === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">تسک‌ها</h1>
            <p className="text-emerald-300">مدیریت و پیگیری تمام تسک‌ها</p>
          </div>
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105">
            <Plus className="w-5 h-5" />
            <span>تسک جدید</span>
          </button>
        </div>

        {/* آمار */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{tasks.length}</div>
            <div className="text-emerald-400 text-sm">کل تسک‌ها</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{tasks.filter(t => t.status === 'completed').length}</div>
            <div className="text-emerald-400 text-sm">انجام شده</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{tasks.filter(t => t.status === 'in-progress').length}</div>
            <div className="text-emerald-400 text-sm">در حال انجام</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{tasks.filter(t => t.status === 'pending').length}</div>
            <div className="text-emerald-400 text-sm">در انتظار</div>
          </div>
        </div>

        {/* فیلترها و جستجو */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4 space-x-reverse">
            
            {/* فیلترها */}
            <div className="flex flex-wrap gap-2 flex-1">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeFilter === filter.key
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-700/50 text-emerald-300 hover:bg-gray-700'
                  }`}
                >
                  {filter.label} ({filter.count})
                </button>
              ))}
            </div>

            {/* جستجو */}
            <div className="relative lg:w-64">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
              <input
                type="text"
                placeholder="جستجو در تسک‌ها..."
                className="w-full rounded-xl py-2 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
              />
            </div>

          </div>
        </div>

        {/* لیست تسک‌ها */}
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <div key={task.id} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300">
              
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3 space-x-reverse flex-1">
                  {getStatusIcon(task.status)}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2">{task.title}</h3>
                    <p className="text-emerald-300 text-sm leading-relaxed">{task.description}</p>
                  </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
                  <MoreVertical className="w-5 h-5 text-emerald-500" />
                </button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-emerald-800/30">
                <div className="flex items-center space-x-4 space-x-reverse text-sm">
                  <span className={`px-3 py-1 rounded-full border ${getPriorityColor(task.priority)}`}>
                    {task.priority === 'high' ? 'بالا' : task.priority === 'medium' ? 'متوسط' : 'پایین'}
                  </span>
                  <div className="flex items-center space-x-1 space-x-reverse text-emerald-400">
                    <Users className="w-4 h-4" />
                    <span>{task.assignee}</span>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse text-emerald-400">
                    <Calendar className="w-4 h-4" />
                    <span>{task.dueDate}</span>
                  </div>
                </div>
                <div className="text-emerald-400 text-sm">{task.project}</div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Tasks;