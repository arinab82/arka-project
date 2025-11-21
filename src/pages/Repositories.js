import React, { useState, useEffect } from 'react';
import { GitBranch, Star, GitPullRequest, AlertCircle, Eye, Fork, Plus, MoreVertical, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockRepositories } from '../data/professionalData';

const Repositories = ({ user }) => {
  const { state, dispatch } = useApp();
  const [repositories, setRepositories] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newRepo, setNewRepo] = useState({
    name: '',
    description: '',
    technology: '',
    projectId: ''
  });

  useEffect(() => {
    setRepositories(mockRepositories);
    dispatch({ type: 'SET_REPOSITORIES', payload: mockRepositories });
  }, [dispatch]);

  const handleCreateRepository = (e) => {
    e.preventDefault();
    const repository = {
      id: Date.now(),
      ...newRepo,
      url: `https://github.com/company/${newRepo.name}`,
      lastCommit: {
        message: 'Repository initialized',
        author: user?.name || 'System',
        date: new Date().toLocaleDateString('fa-IR'),
        hash: '0000000'
      },
      branches: ['main'],
      openPRs: 0,
      issues: 0,
      stars: 0,
      forks: 0,
      watchers: 0
    };

    setRepositories(prev => [...prev, repository]);
    dispatch({ type: 'ADD_REPOSITORY', payload: repository });
    setNewRepo({ name: '', description: '', technology: '', projectId: '' });
    setShowCreateForm(false);
  };

  const filteredRepositories = repositories.filter(repo =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repo.technology.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">مخازن کد</h1>
            <p className="text-emerald-300">مدیریت و پیگیری مخازن کد پروژه‌ها ({repositories.length} repository)</p>
          </div>
          <button 
            onClick={() => setShowCreateForm(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>مخزن جدید</span>
          </button>
        </div>

        {/* جستجو */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
              <input
                type="text"
                placeholder="جستجو در مخازن..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl py-3 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* فرم ایجاد مخزن */}
        {showCreateForm && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
            <h3 className="text-xl font-bold text-emerald-400 mb-4">ایجاد مخزن جدید</h3>
            <form onSubmit={handleCreateRepository} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="نام مخزن"
                  value={newRepo.name}
                  onChange={(e) => setNewRepo({...newRepo, name: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <select
                  value={newRepo.projectId}
                  onChange={(e) => setNewRepo({...newRepo, projectId: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
                  required
                >
                  <option value="">انتخاب پروژه</option>
                  <option value="1">سیستم مدیریت مشتریان</option>
                  <option value="2">اپلیکیشن موبایل فروشگاه</option>
                </select>
              </div>

              <textarea
                placeholder="توضیحات مخزن"
                value={newRepo.description}
                onChange={(e) => setNewRepo({...newRepo, description: e.target.value})}
                rows="3"
                className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300 resize-none"
                required
              />

              <input
                type="text"
                placeholder="تکنولوژی‌ها (مثال: React, Node.js)"
                value={newRepo.technology}
                onChange={(e) => setNewRepo({...newRepo, technology: e.target.value})}
                className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                required
              />

              <div className="flex items-center space-x-3 space-x-reverse">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300"
                >
                  ایجاد مخزن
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

        {/* لیست مخازن */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredRepositories.map((repo) => (
            <div key={repo.id} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300">
              
              {/* هدر مخزن */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="p-2 rounded-xl bg-emerald-500/20">
                    <GitBranch className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{repo.name}</h3>
                    <p className="text-emerald-400 text-sm">{repo.technology}</p>
                  </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
                  <MoreVertical className="w-5 h-5 text-emerald-500" />
                </button>
              </div>

              {/* توضیحات */}
              <p className="text-emerald-300 text-sm mb-4 leading-relaxed">
                {repo.description}
              </p>

              {/* آخرین کامیت */}
              <div className="mb-4 p-3 rounded-xl bg-gray-700/30">
                <div className="flex items-center space-x-2 space-x-reverse mb-2">
                  <GitBranch className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-400 text-sm">آخرین کامیت</span>
                </div>
                <div className="text-white text-sm font-medium mb-1">
                  {repo.lastCommit.message}
                </div>
                <div className="flex items-center justify-between text-xs text-emerald-500">
                  <span>{repo.lastCommit.author}</span>
                  <span>{repo.lastCommit.date}</span>
                </div>
              </div>

              {/* آمار */}
              <div className="flex items-center justify-between pt-4 border-t border-emerald-800/30">
                <div className="flex items-center space-x-4 space-x-reverse text-sm text-emerald-400">
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <GitBranch className="w-4 h-4" />
                    <span>{repo.branches.length}</span>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <GitPullRequest className="w-4 h-4" />
                    <span>{repo.openPRs}</span>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <AlertCircle className="w-4 h-4" />
                    <span>{repo.issues}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 space-x-reverse text-sm text-emerald-400">
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Star className="w-4 h-4" />
                    <span>{repo.stars}</span>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Eye className="w-4 h-4" />
                    <span>{repo.watchers}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Repositories;