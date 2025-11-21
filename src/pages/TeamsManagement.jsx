import React, { useState, useEffect } from 'react';
import { Users, Plus, Search, Mail, Phone, MapPin, Code, Trash2, Edit, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockTeams, userRoles } from '../data/professionalData';

const TeamsManagement = ({ user }) => {
  const { state, dispatch } = useApp();
  const [teams, setTeams] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showAddMemberForm, setShowAddMemberForm] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newTeam, setNewTeam] = useState({
    name: '',
    description: '',
    technology: '',
    lead: ''
  });
  const [newMember, setNewMember] = useState({
    name: '',
    role: userRoles.FRONTEND_DEV,
    email: '',
    skills: ''
  });

  useEffect(() => {
    setTeams(mockTeams);
    dispatch({ type: 'SET_TEAMS', payload: mockTeams });
  }, [dispatch]);

  const handleCreateTeam = (e) => {
    e.preventDefault();
    const team = {
      id: Date.now(),
      ...newTeam,
      members: [],
      createdAt: new Date().toLocaleDateString('fa-IR')
    };

    setTeams(prev => [...prev, team]);
    dispatch({ type: 'CREATE_TEAM', payload: team });
    setNewTeam({ name: '', description: '', technology: '', lead: '' });
    setShowCreateForm(false);
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    const member = {
      id: Date.now(),
      ...newMember,
      avatar: newMember.name.charAt(0),
      workload: 0,
      skills: newMember.skills.split(',').map(skill => skill.trim())
    };

    setTeams(prev => 
      prev.map(team =>
        team.id === selectedTeam.id
          ? { ...team, members: [...team.members, member] }
          : team
      )
    );

    setNewMember({ name: '', role: userRoles.FRONTEND_DEV, email: '', skills: '' });
    setShowAddMemberForm(false);
    setSelectedTeam(null);
  };

  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.lead.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">مدیریت تیم‌ها</h1>
            <p className="text-emerald-300">سازماندهی و مدیریت تیم‌های توسعه ({teams.length} تیم)</p>
          </div>
          <button 
            onClick={() => setShowCreateForm(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>ایجاد تیم جدید</span>
          </button>
        </div>

        {/* جستجو */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
              <input
                type="text"
                placeholder="جستجو در تیم‌ها..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl py-3 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* فرم ایجاد تیم */}
        {showCreateForm && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
            <h3 className="text-xl font-bold text-emerald-400 mb-4">ایجاد تیم جدید</h3>
            <form onSubmit={handleCreateTeam} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="نام تیم"
                  value={newTeam.name}
                  onChange={(e) => setNewTeam({...newTeam, name: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <input
                  type="text"
                  placeholder="تکنولوژی‌های اصلی"
                  value={newTeam.technology}
                  onChange={(e) => setNewTeam({...newTeam, technology: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
              </div>
              
              <textarea
                placeholder="توضیحات تیم"
                value={newTeam.description}
                onChange={(e) => setNewTeam({...newTeam, description: e.target.value})}
                rows="3"
                className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300 resize-none"
                required
              />

              <input
                type="text"
                placeholder="سرپرست تیم"
                value={newTeam.lead}
                onChange={(e) => setNewTeam({...newTeam, lead: e.target.value})}
                className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                required
              />

              <div className="flex items-center space-x-3 space-x-reverse">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300"
                >
                  ایجاد تیم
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

        {/* فرم اضافه کردن عضو */}
        {showAddMemberForm && selectedTeam && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
            <h3 className="text-xl font-bold text-emerald-400 mb-4">
              اضافه کردن عضو به تیم {selectedTeam.name}
            </h3>
            <form onSubmit={handleAddMember} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="نام کامل"
                  value={newMember.name}
                  onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <select
                  value={newMember.role}
                  onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
                >
                  {Object.values(userRoles).map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="ایمیل"
                  value={newMember.email}
                  onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <input
                  type="text"
                  placeholder="مهارت‌ها (با کاما جدا کنید)"
                  value={newMember.skills}
                  onChange={(e) => setNewMember({...newMember, skills: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
              </div>

              <div className="flex items-center space-x-3 space-x-reverse">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300"
                >
                  اضافه کردن عضو
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddMemberForm(false);
                    setSelectedTeam(null);
                  }}
                  className="px-6 py-3 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-all duration-300"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        )}

        {/* لیست تیم‌ها */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredTeams.map((team) => (
            <div key={team.id} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300">
              
              {/* هدر تیم */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="p-2 rounded-xl bg-emerald-500/20">
                    <Users className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{team.name}</h3>
                    <p className="text-emerald-400 text-sm">{team.lead}</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setSelectedTeam(team);
                    setShowAddMemberForm(true);
                  }}
                  className="p-2 rounded-lg hover:bg-emerald-500/20 transition-colors"
                  title="اضافه کردن عضو"
                >
                  <UserPlus className="w-5 h-5 text-emerald-400" />
                </button>
              </div>

              {/* توضیحات تیم */}
              <p className="text-emerald-300 text-sm mb-4 leading-relaxed">
                {team.description}
              </p>

              {/* تکنولوژی‌ها */}
              <div className="mb-4">
                <div className="flex items-center space-x-2 space-x-reverse mb-2">
                  <Code className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-400 text-sm">تکنولوژی‌ها:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {team.technology.split(', ').map((tech, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded-lg text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* اعضای تیم */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-emerald-400 text-sm">اعضای تیم ({team.members.length})</span>
                </div>
                <div className="space-y-2">
                  {team.members.slice(0, 3).map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-700/30">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                          <span className="text-emerald-400 text-sm font-bold">{member.avatar}</span>
                        </div>
                        <div>
                          <div className="text-white text-sm font-medium">{member.name}</div>
                          <div className="text-emerald-400 text-xs">{member.role}</div>
                        </div>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${
                        member.workload > 80 ? 'bg-rose-500' :
                        member.workload > 60 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`} />
                    </div>
                  ))}
                  {team.members.length > 3 && (
                    <div className="text-center text-emerald-400 text-sm py-1">
                      + {team.members.length - 3} عضو دیگر
                    </div>
                  )}
                </div>
              </div>

              {/* آمار تیم */}
              <div className="flex items-center justify-between pt-4 border-t border-emerald-800/30 text-sm text-emerald-400">
                <span>میانگین workload: {Math.round(team.members.reduce((sum, m) => sum + m.workload, 0) / team.members.length)}%</span>
                <span>{team.members.length} عضو</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TeamsManagement;