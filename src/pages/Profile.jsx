import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Edit, Save, Camera, Briefcase, Award, Clock } from 'lucide-react';

const Profile = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'محمد رضایی',
    username: user?.username || 'mohammad',
    email: user?.email || 'mohammad@arka.com',
    phone: '۰۹۱۲۱۲۳۴۵۶۷',
    location: 'تهران، ایران',
    position: 'توسعه‌دهنده فرانت‌اند',
    department: 'تیم فنی',
    joinDate: '۱۴۰۲/۰۱/۱۵',
    bio: 'توسعه‌دهنده با سابقه در زمینه وب اپلیکیشن‌های مدرن. علاقه‌مند به تکنولوژی‌های جدید و چالش‌های پیچیده.'
  });

  const stats = [
    { icon: Briefcase, label: 'پروژه‌ها', value: '۲۴', change: '+۳' },
    { icon: Award, label: 'تسک‌های تکمیل شده', value: '۱۸۷', change: '+۱۲' },
    { icon: Clock, label: 'ساعات کاری', value: '۱,۲۴۰', change: '+۴۵' },
  ];

  const skills = [
    { name: 'React', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'Node.js', level: 75 },
    { name: 'UI/UX Design', level: 70 },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // اینجا می‌تونی اطلاعات رو به سرور ارسال کنی
  };

  const handleInputChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">پروفایل کاربری</h1>
            <p className="text-emerald-300">مدیریت اطلاعات شخصی و حرفه‌ای</p>
          </div>
          <button
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105"
          >
            {isEditing ? <Save className="w-5 h-5" /> : <Edit className="w-5 h-5" />}
            <span>{isEditing ? 'ذخیره تغییرات' : 'ویرایش پروفایل'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* سمت چپ: اطلاعات کاربر */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* کارت اطلاعات اصلی */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <div className="flex items-start space-x-6 space-x-reverse mb-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">{profileData.name.charAt(0)}</span>
                  </div>
                  <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center hover:bg-emerald-400 transition-colors">
                    <Camera className="w-4 h-4 text-white" />
                  </button>
                </div>
                
                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-4">
                      <input
                        type="text"
                        name="name"
                        value={profileData.name}
                        onChange={handleInputChange}
                        className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                      />
                      <input
                        type="text"
                        name="position"
                        value={profileData.position}
                        onChange={handleInputChange}
                        className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                      />
                    </div>
                  ) : (
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">{profileData.name}</h2>
                      <p className="text-emerald-400 text-lg">{profileData.position}</p>
                      <p className="text-emerald-300 mt-1">{profileData.department}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* بیوگرافی */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-emerald-400 mb-3">درباره من</h3>
                {isEditing ? (
                  <textarea
                    name="bio"
                    value={profileData.bio}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300 resize-none"
                  />
                ) : (
                  <p className="text-emerald-300 leading-relaxed">{profileData.bio}</p>
                )}
              </div>

              {/* اطلاعات تماس */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 space-x-reverse text-emerald-300">
                  <Mail className="w-5 h-5 text-emerald-500" />
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                      className="flex-1 rounded-xl py-2 px-3 bg-gray-700/50 border border-emerald-800/30 text-white focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                    />
                  ) : (
                    <span>{profileData.email}</span>
                  )}
                </div>
                
                <div className="flex items-center space-x-3 space-x-reverse text-emerald-300">
                  <Phone className="w-5 h-5 text-emerald-500" />
                  {isEditing ? (
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleInputChange}
                      className="flex-1 rounded-xl py-2 px-3 bg-gray-700/50 border border-emerald-800/30 text-white focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                    />
                  ) : (
                    <span>{profileData.phone}</span>
                  )}
                </div>
                
                <div className="flex items-center space-x-3 space-x-reverse text-emerald-300">
                  <MapPin className="w-5 h-5 text-emerald-500" />
                  {isEditing ? (
                    <input
                      type="text"
                      name="location"
                      value={profileData.location}
                      onChange={handleInputChange}
                      className="flex-1 rounded-xl py-2 px-3 bg-gray-700/50 border border-emerald-800/30 text-white focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                    />
                  ) : (
                    <span>{profileData.location}</span>
                  )}
                </div>
                
                <div className="flex items-center space-x-3 space-x-reverse text-emerald-300">
                  <Calendar className="w-5 h-5 text-emerald-500" />
                  <span>عضو از {profileData.joinDate}</span>
                </div>
              </div>
            </div>

            {/* مهارت‌ها */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <h3 className="text-xl font-bold text-emerald-400 mb-6">مهارت‌ها</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-300 font-medium">{skill.name}</span>
                      <span className="text-emerald-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* سمت راست: آمار و اطلاعات */}
          <div className="space-y-6">
            
            {/* آمار */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <h3 className="text-xl font-bold text-emerald-400 mb-6">آمار عملکرد</h3>
              <div className="space-y-4">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-gray-700/30">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="p-2 rounded-lg bg-emerald-500/20">
                        <stat.icon className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <div className="text-white font-bold">{stat.value}</div>
                        <div className="text-emerald-400 text-sm">{stat.label}</div>
                      </div>
                    </div>
                    <span className={`text-sm font-medium ${
                      stat.change.startsWith('+') ? 'text-green-400' : 'text-rose-400'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* اطلاعات حرفه‌ای */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <h3 className="text-xl font-bold text-emerald-400 mb-4">اطلاعات حرفه‌ای</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-300">سطح دسترسی</span>
                  <span className="text-emerald-400 font-medium">مدیر</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-emerald-300">وضعیت حساب</span>
                  <span className="text-green-400 font-medium">فعال</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-emerald-300">آخرین فعالیت</span>
                  <span className="text-emerald-400 font-medium">امروز</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-emerald-300">اعتبار سنجی</span>
                  <span className="text-green-400 font-medium">تایید شده</span>
                </div>
              </div>
            </div>

            {/* دستاوردها */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <h3 className="text-xl font-bold text-emerald-400 mb-4">دستاوردها</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 space-x-reverse p-3 rounded-xl bg-amber-500/10">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-amber-300 text-sm">تکمیل ۱۰۰ تسک</span>
                </div>
                <div className="flex items-center space-x-3 space-x-reverse p-3 rounded-xl bg-blue-500/10">
                  <Award className="w-5 h-5 text-blue-400" />
                  <span className="text-blue-300 text-sm">۵ پروژه موفق</span>
                </div>
                <div className="flex items-center space-x-3 space-x-reverse p-3 rounded-xl bg-purple-500/10">
                  <Award className="w-5 h-5 text-purple-400" />
                  <span className="text-purple-300 text-sm">عضویت ۱ ساله</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;