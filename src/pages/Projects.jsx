import React, { useState, useEffect } from 'react';
import { Folder, Plus, Users, Calendar, MoreVertical, Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockProjects } from '../data/professionalData';

const Projects = ({ setCurrentPage }) => {
  const { state, dispatch } = useApp();
  const [projects, setProjects] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    deadline: ''
  });

  // لود فوری پروژه‌ها بدون تاخیر
  useEffect(() => {
    setProjects(mockProjects);
    dispatch({ type: 'SET_PROJECTS', payload: mockProjects });
  }, [dispatch]);

  const handleAddProject = (e) => {
    e.preventDefault();
    const project = {
      id: Date.now(),
      name: newProject.name,
      description: newProject.description,
      progress: 0,
      members: 1,
      deadline: newProject.deadline,
      status: 'در حال انجام',
      createdAt: new Date().toLocaleDateString('fa-IR')
    };

    // اضافه کردن فوری بدون لودینگ
    setProjects(prev => [...prev, project]);
    dispatch({ type: 'ADD_PROJECT', payload: project });
    setNewProject({ name: '', description: '', deadline: '' });
    setShowAddForm(false);
  };

  const handleDeleteProject = (projectId) => {
    if (window.confirm('آیا از حذف این پروژه مطمئن هستید؟')) {
      setProjects(prev => prev.filter(project => project.id !== projectId));
    }
  };

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">پروژه‌ها</h1>
            <p className="text-emerald-300">
              مدیریت و پیگیری تمام پروژه‌ها ({projects.length} پروژه)
            </p>
          </div>
          <button 
            onClick={() => setShowAddForm(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>پروژه جدید</span>
          </button>
        </div>

        {/* فرم اضافه کردن پروژه */}
        {showAddForm && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
            <h3 className="text-xl font-bold text-emerald-400 mb-4">پروژه جدید</h3>
            <form onSubmit={handleAddProject} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="نام پروژه"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <input
                  type="text"
                  placeholder="تاریخ ددلاین (مثال: ۱۴۰۲/۱۲/۱۵)"
                  value={newProject.deadline}
                  onChange={(e) => setNewProject({...newProject, deadline: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
              </div>
              <textarea
                placeholder="توضیحات پروژه"
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                rows="3"
                className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300 resize-none"
                required
              />
              <div className="flex items-center space-x-3 space-x-reverse">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300"
                >
                  <Plus className="w-5 h-5" />
                  <span>ایجاد پروژه</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-3 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-all duration-300"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        )}

        {/* جستجو و فیلتر */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
              <input
                type="text"
                placeholder="جستجو در پروژه‌ها..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl py-3 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
              />
            </div>
            <select 
              className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
            >
              <option value="">همه وضعیت‌ها</option>
              <option value="active">در حال انجام</option>
              <option value="completed">تکمیل شده</option>
              <option value="pending">در انتظار</option>
            </select>
          </div>
        </div>

        {/* لیست پروژه‌ها */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300 hover:scale-105"
              >
                
                {/* هدر پروژه */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="p-2 rounded-xl bg-emerald-900/50">
                      <Folder className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{project.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        project.status === 'تکمیل شده' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <button 
                      onClick={() => handleDeleteProject(project.id)}
                      className="p-2 rounded-lg hover:bg-rose-500/20 transition-colors"
                      title="حذف پروژه"
                    >
                      <Trash2 className="w-4 h-4 text-rose-400" />
                    </button>
                    <button 
                      className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors"
                    >
                      <MoreVertical className="w-5 h-5 text-emerald-500" />
                    </button>
                  </div>
                </div>

                {/* توضیحات */}
                <p className="text-emerald-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* پیشرفت */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-emerald-400 mb-2">
                    <span>پیشرفت</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* اطلاعات پایین */}
                <div className="flex items-center justify-between pt-4 border-t border-emerald-800/30">
                  <div className="flex items-center space-x-4 space-x-reverse text-sm text-emerald-400">
                    <div className="flex items-center space-x-1 space-x-reverse">
                      <Users className="w-4 h-4" />
                      <span>{project.members}</span>
                    </div>
                    <div className="flex items-center space-x-1 space-x-reverse">
                      <Calendar className="w-4 h-4" />
                      <span>{project.deadline}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setCurrentPage('project-detail')}
                    className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors"
                  >
                    مشاهده
                  </button>
                </div>

              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <Folder className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-emerald-400 mb-2">پروژه‌ای یافت نشد</h3>
              <p className="text-emerald-300">
                {searchTerm ? 
                  "هیچ پروژه‌ای با معیارهای جستجوی شما مطابقت ندارد" :
                  "هنوز هیچ پروژه‌ای ایجاد نکرده‌اید. برای شروع یک پروژه جدید ایجاد کنید"
                }
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Projects;