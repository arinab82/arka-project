import React, { useState, useEffect } from 'react';
import { Folder, Plus, Users, Calendar, Code, GitBranch, Cloud, BarChart3, Target } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockProjects, projectTypes, projectPhases } from '../data/professionalData';

const ProfessionalProjects = ({ setCurrentPage }) => {
  const { state, dispatch, simulateLoading } = useApp();
  const [projects, setProjects] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState('all');
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    type: projectTypes.WEB_APP,
    budget: '',
    technologyStack: '',
    deadline: ''
  });

  useEffect(() => {
    const loadProjects = async () => {
      await simulateLoading('SET_PROJECTS', mockProjects);
      setProjects(mockProjects);
    };
    loadProjects();
  }, [simulateLoading]);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    const project = {
      id: Date.now(),
      ...newProject,
      status: 'در حال تحلیل',
      currentPhase: projectPhases.ANALYSIS,
      progress: 0,
      startDate: new Date().toLocaleDateString('fa-IR'),
      technologyStack: newProject.technologyStack.split(',').map(tech => tech.trim()),
      teams: [1], // تیم پیش‌فرض
      manager: 'مدیر سیستم',
      repository: `https://github.com/company/${newProject.name.toLowerCase().replace(/\s+/g, '-')}`
    };

    await simulateLoading('ADD_PROJECT', project);
    setProjects(prev => [...prev, project]);
    setNewProject({
      name: '', description: '', type: projectTypes.WEB_APP, budget: '', technologyStack: '', deadline: ''
    });
    setShowCreateForm(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'تکمیل شده': return 'bg-green-500/20 text-green-400';
      case 'در حال توسعه': return 'bg-blue-500/20 text-blue-400';
      case 'در حال تحلیل': return 'bg-amber-500/20 text-amber-400';
      case 'متوقف شده': return 'bg-rose-500/20 text-rose-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getPhaseColor = (phase) => {
    switch (phase) {
      case projectPhases.ANALYSIS: return 'border-l-amber-500';
      case projectPhases.DEVELOPMENT: return 'border-l-blue-500';
      case projectPhases.TESTING: return 'border-l-purple-500';
      case projectPhases.DEPLOYMENT: return 'border-l-emerald-500';
      case projectPhases.MAINTENANCE: return 'border-l-gray-500';
      default: return 'border-l-gray-500';
    }
  };

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.type === filter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">پروژه‌های حرفه‌ای</h1>
            <p className="text-emerald-300">مدیریت جامع پروژه‌های برنامه‌نویسی ({projects.length} پروژه)</p>
          </div>
          <button 
            onClick={() => setShowCreateForm(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>پروژه جدید</span>
          </button>
        </div>

        {/* آمار پروژه‌ها */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800/50 rounded-xl p-4 border border-emerald-800/30">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">{projects.length}</div>
                <div className="text-emerald-400 text-sm">کل پروژه‌ها</div>
              </div>
              <Folder className="w-8 h-8 text-emerald-400" />
            </div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-emerald-800/30">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">
                  {projects.filter(p => p.status === 'در حال توسعه').length}
                </div>
                <div className="text-blue-400 text-sm">در حال توسعه</div>
              </div>
              <Code className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-emerald-800/30">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">
                  {projects.filter(p => p.status === 'تکمیل شده').length}
                </div>
                <div className="text-green-400 text-sm">تکمیل شده</div>
              </div>
              <Target className="w-8 h-8 text-green-400" />
            </div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-emerald-800/30">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-white">
                  {Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)}%
                </div>
                <div className="text-amber-400 text-sm">میانگین پیشرفت</div>
              </div>
              <BarChart3 className="w-8 h-8 text-amber-400" />
            </div>
          </div>
        </div>

        {/* فرم ایجاد پروژه */}
        {showCreateForm && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
            <h3 className="text-xl font-bold text-emerald-400 mb-4">ایجاد پروژه جدید</h3>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="نام پروژه"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <select
                  value={newProject.type}
                  onChange={(e) => setNewProject({...newProject, type: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
                >
                  {Object.values(projectTypes).map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <textarea
                placeholder="توضیحات پروژه"
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                rows="3"
                className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300 resize-none"
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="بودجه (تومان)"
                  value={newProject.budget}
                  onChange={(e) => setNewProject({...newProject, budget: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                />
                <input
                  type="text"
                  placeholder="تکنولوژی‌ها (با کاما جدا کنید)"
                  value={newProject.technologyStack}
                  onChange={(e) => setNewProject({...newProject, technologyStack: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <input
                  type="text"
                  placeholder="ددلاین (۱۴۰۲/۱۲/۳۰)"
                  value={newProject.deadline}
                  onChange={(e) => setNewProject({...newProject, deadline: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
              </div>

              <div className="flex items-center space-x-3 space-x-reverse">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300"
                >
                  ایجاد پروژه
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

        {/* فیلترها */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              filter === 'all' ? 'bg-emerald-500 text-white' : 'bg-gray-700/50 text-emerald-300 hover:bg-gray-700'
            }`}
          >
            همه
          </button>
          {Object.values(projectTypes).map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                filter === type ? 'bg-emerald-500 text-white' : 'bg-gray-700/50 text-emerald-300 hover:bg-gray-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* لیست پروژه‌ها */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className={`bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300 hover:scale-105 ${getPhaseColor(project.currentPhase)} border-l-4`}
            >
              
              {/* هدر پروژه */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="p-2 rounded-xl bg-emerald-500/20">
                    <Folder className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{project.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                      <span className="text-emerald-400 text-xs">{project.type}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* توضیحات */}
              <p className="text-emerald-300 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* تکنولوژی‌ها */}
              <div className="flex flex-wrap gap-1 mb-4">
                {project.technologyStack.slice(0, 3).map((tech, index) => (
                  <span 
                    key={index}
                    className="px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-lg text-xs"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologyStack.length > 3 && (
                  <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded-lg text-xs">
                    +{project.technologyStack.length - 3}
                  </span>
                )}
              </div>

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
              <div className="space-y-3 pt-4 border-t border-emerald-800/30">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <Calendar className="w-4 h-4" />
                    <span>{project.deadline}</span>
                  </div>
                  <div className="text-emerald-400">
                    {project.budget ? `${Number(project.budget).toLocaleString()} تومان` : 'بودجه نامشخص'}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm text-emerald-400">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{project.manager}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <GitBranch className="w-4 h-4" />
                    <span>Repo</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-emerald-500">
                  <span>فاز: {project.currentPhase}</span>
                  <span>شروع: {project.startDate}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ProfessionalProjects;