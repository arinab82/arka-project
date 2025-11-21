import React, { useState, useEffect } from 'react';
import { Cloud, CheckCircle, Clock, AlertCircle, Play, Plus, MoreVertical, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockDeployments } from '../data/professionalData';

const Deployments = ({ user }) => {
  const { state, dispatch } = useApp();
  const [deployments, setDeployments] = useState([]);
  const [showDeployForm, setShowDeployForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newDeployment, setNewDeployment] = useState({
    projectId: '',
    environment: 'staging',
    version: '',
    commit: ''
  });

  useEffect(() => {
    setDeployments(mockDeployments);
    dispatch({ type: 'SET_DEPLOYMENTS', payload: mockDeployments });
  }, [dispatch]);

  const handleDeploy = (e) => {
    e.preventDefault();
    const deployment = {
      id: Date.now(),
      ...newDeployment,
      status: 'در حال استقرار',
      deployedBy: user?.name || 'System',
      deployedAt: new Date().toLocaleString('fa-IR'),
      changes: 'استقرار جدید'
    };

    setDeployments(prev => [deployment, ...prev]);
    dispatch({ type: 'ADD_DEPLOYMENT', payload: deployment });
    setNewDeployment({ projectId: '', environment: 'staging', version: '', commit: '' });
    setShowDeployForm(false);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'موفق':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'در حال استقرار':
        return <Clock className="w-5 h-5 text-amber-500" />;
      case 'ناموفق':
        return <AlertCircle className="w-5 h-5 text-rose-500" />;
      default:
        return <Cloud className="w-5 h-5 text-gray-500" />;
    }
  };

  const getEnvironmentColor = (environment) => {
    switch (environment) {
      case 'production':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      case 'staging':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'development':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const filteredDeployments = deployments.filter(deployment =>
    deployment.version.toLowerCase().includes(searchTerm.toLowerCase()) ||
    deployment.changes.toLowerCase().includes(searchTerm.toLowerCase()) ||
    deployment.deployedBy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">استقرارها</h1>
            <p className="text-emerald-300">مدیریت و پیگیری استقرارهای پروژه‌ها ({deployments.length} deployment)</p>
          </div>
          <button 
            onClick={() => setShowDeployForm(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105"
          >
            <Play className="w-5 h-5" />
            <span>استقرار جدید</span>
          </button>
        </div>

        {/* جستجو */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
              <input
                type="text"
                placeholder="جستجو در استقرارها..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl py-3 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* فرم استقرار جدید */}
        {showDeployForm && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
            <h3 className="text-xl font-bold text-emerald-400 mb-4">استقرار جدید</h3>
            <form onSubmit={handleDeploy} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  value={newDeployment.projectId}
                  onChange={(e) => setNewDeployment({...newDeployment, projectId: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
                  required
                >
                  <option value="">انتخاب پروژه</option>
                  <option value="1">سیستم مدیریت مشتریان</option>
                  <option value="2">اپلیکیشن موبایل فروشگاه</option>
                </select>
                
                <select
                  value={newDeployment.environment}
                  onChange={(e) => setNewDeployment({...newDeployment, environment: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
                  required
                >
                  <option value="development">Development</option>
                  <option value="staging">Staging</option>
                  <option value="production">Production</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="ورژن (مثال: v1.2.3)"
                  value={newDeployment.version}
                  onChange={(e) => setNewDeployment({...newDeployment, version: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <input
                  type="text"
                  placeholder="کامیت (مثال: a1b2c3d4)"
                  value={newDeployment.commit}
                  onChange={(e) => setNewDeployment({...newDeployment, commit: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
              </div>

              <div className="flex items-center space-x-3 space-x-reverse">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300"
                >
                  شروع استقرار
                </button>
                <button
                  type="button"
                  onClick={() => setShowDeployForm(false)}
                  className="px-6 py-3 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-all duration-300"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        )}

        {/* لیست استقرارها */}
        <div className="space-y-4">
          {filteredDeployments.map((deployment) => (
            <div key={deployment.id} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300">
              
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3 space-x-reverse flex-1">
                  {getStatusIcon(deployment.status)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 space-x-reverse mb-2">
                      <h3 className="text-lg font-bold text-white">استقرار {deployment.version}</h3>
                      <span className={`px-3 py-1 rounded-full border text-sm ${getEnvironmentColor(deployment.environment)}`}>
                        {deployment.environment === 'production' ? 'Production' :
                         deployment.environment === 'staging' ? 'Staging' : 'Development'}
                      </span>
                    </div>
                    
                    <p className="text-emerald-300 text-sm leading-relaxed">
                      {deployment.changes}
                    </p>
                  </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
                  <MoreVertical className="w-5 h-5 text-emerald-500" />
                </button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-emerald-800/30">
                <div className="flex items-center space-x-4 space-x-reverse text-sm text-emerald-400">
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Cloud className="w-4 h-4" />
                    <span>{deployment.deployedBy}</span>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <span>کامیت: {deployment.commit}</span>
                  </div>
                </div>
                <div className="text-emerald-400 text-sm">{deployment.deployedAt}</div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Deployments;