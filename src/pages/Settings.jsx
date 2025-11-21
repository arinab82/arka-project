import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Shield, User, Palette, Database, Globe, Keyboard, Eye, EyeOff, Save } from 'lucide-react';

const Settings = ({ user }) => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    // تنظیمات عمومی
    language: 'fa',
    timezone: 'Asia/Tehran',
    dateFormat: 'jalali',
    
    // تنظیمات اعلان‌ها
    emailNotifications: true,
    pushNotifications: true,
    taskAssignments: true,
    deadlineReminders: true,
    
    // تنظیمات حریم خصوصی
    profileVisibility: 'public',
    showOnlineStatus: true,
    
    // تنظیمات ظاهری
    theme: 'dark',
    fontSize: 'medium',
    
    // تنظیمات پیشرفته
    autoSave: true,
    backupInterval: 'daily'
  });

  const [showPassword, setShowPassword] = useState(false);

  const tabs = [
    { id: 'general', label: 'عمومی', icon: SettingsIcon },
    { id: 'notifications', label: 'اعلان‌ها', icon: Bell },
    { id: 'privacy', label: 'حریم خصوصی', icon: Shield },
    { id: 'appearance', label: 'ظاهری', icon: Palette },
    { id: 'advanced', label: 'پیشرفته', icon: Database }
  ];

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = () => {
    // ذخیره تنظیمات در localStorage
    localStorage.setItem('arka-settings', JSON.stringify(settings));
    alert('تنظیمات با موفقیت ذخیره شد');
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-emerald-300 mb-2">زبان</label>
          <select
            value={settings.language}
            onChange={(e) => handleSettingChange('general', 'language', e.target.value)}
            className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
          >
            <option value="fa">فارسی</option>
            <option value="en">English</option>
          </select>
        </div>
        
        <div>
          <label className="block text-emerald-300 mb-2">منطقه زمانی</label>
          <select
            value={settings.timezone}
            onChange={(e) => handleSettingChange('general', 'timezone', e.target.value)}
            className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
          >
            <option value="Asia/Tehran">تهران (UTC+3:30)</option>
            <option value="UTC">UTC</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-emerald-300 mb-2">فرمت تاریخ</label>
        <select
          value={settings.dateFormat}
          onChange={(e) => handleSettingChange('general', 'dateFormat', e.target.value)}
          className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
        >
          <option value="jalali">شمسی (۱۴۰۲/۱۱/۳۰)</option>
          <option value="gregorian">میلادی (2024/02/19)</option>
        </select>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30">
          <div>
            <div className="text-white font-medium">اعلان‌های ایمیلی</div>
            <div className="text-emerald-400 text-sm">دریافت اعلان‌ها از طریق ایمیل</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => handleSettingChange('notifications', 'emailNotifications', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30">
          <div>
            <div className="text-white font-medium">اعلان‌های push</div>
            <div className="text-emerald-400 text-sm">اعلان‌های لحظه‌ای در مرورگر</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.pushNotifications}
              onChange={(e) => handleSettingChange('notifications', 'pushNotifications', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30">
          <div>
            <div className="text-white font-medium">اعلان واگذاری تسک</div>
            <div className="text-emerald-400 text-sm">زمانی که تسک جدیدی به شما واگذار می‌شود</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.taskAssignments}
              onChange={(e) => handleSettingChange('notifications', 'taskAssignments', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30">
          <div>
            <div className="text-white font-medium">یادآوری ددلاین</div>
            <div className="text-emerald-400 text-sm">اعلان نزدیک شدن به مهلت تحویل</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.deadlineReminders}
              onChange={(e) => handleSettingChange('notifications', 'deadlineReminders', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-emerald-300 mb-2">نمایش پروفایل</label>
        <select
          value={settings.profileVisibility}
          onChange={(e) => handleSettingChange('privacy', 'profileVisibility', e.target.value)}
          className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
        >
          <option value="public">عمومی</option>
          <option value="team">فقط اعضای تیم</option>
          <option value="private">خصوصی</option>
        </select>
      </div>

      <div className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30">
        <div>
          <div className="text-white font-medium">نمایش وضعیت آنلاین</div>
          <div className="text-emerald-400 text-sm">نمایش وضعیت آنلاین بودن شما برای سایرین</div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={settings.showOnlineStatus}
            onChange={(e) => handleSettingChange('privacy', 'showOnlineStatus', e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
        </label>
      </div>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-emerald-300 mb-2">تم</label>
        <select
          value={settings.theme}
          onChange={(e) => handleSettingChange('appearance', 'theme', e.target.value)}
          className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
        >
          <option value="dark">تیره</option>
          <option value="light">روشن</option>
          <option value="auto">هماهنگ با سیستم</option>
        </select>
      </div>

      <div>
        <label className="block text-emerald-300 mb-2">اندازه فونت</label>
        <select
          value={settings.fontSize}
          onChange={(e) => handleSettingChange('appearance', 'fontSize', e.target.value)}
          className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
        >
          <option value="small">کوچک</option>
          <option value="medium">متوسط</option>
          <option value="large">بزرگ</option>
        </select>
      </div>
    </div>
  );

  const renderAdvancedSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30">
        <div>
          <div className="text-white font-medium">ذخیره خودکار</div>
          <div className="text-emerald-400 text-sm">ذخیره خودکار تغییرات هر ۵ دقیقه</div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={settings.autoSave}
            onChange={(e) => handleSettingChange('advanced', 'autoSave', e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
        </label>
      </div>

      <div>
        <label className="block text-emerald-300 mb-2">بک‌آپ خودکار</label>
        <select
          value={settings.backupInterval}
          onChange={(e) => handleSettingChange('advanced', 'backupInterval', e.target.value)}
          className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
        >
          <option value="disabled">غیرفعال</option>
          <option value="daily">روزانه</option>
          <option value="weekly">هفتگی</option>
          <option value="monthly">ماهانه</option>
        </select>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'general': return renderGeneralSettings();
      case 'notifications': return renderNotificationSettings();
      case 'privacy': return renderPrivacySettings();
      case 'appearance': return renderAppearanceSettings();
      case 'advanced': return renderAdvancedSettings();
      default: return renderGeneralSettings();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">تنظیمات</h1>
            <p className="text-emerald-300">شخصی‌سازی محیط کار و تنظیمات حساب کاربری</p>
          </div>
          <button 
            onClick={handleSaveSettings}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105"
          >
            <Save className="w-5 h-5" />
            <span>ذخیره تنظیمات</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* سایدبار تب‌ها */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-3 space-x-reverse w-full p-4 rounded-xl text-right transition-all duration-300 ${
                        activeTab === tab.id 
                          ? 'bg-emerald-500/20 text-emerald-300 border-r-2 border-emerald-500' 
                          : 'text-emerald-200 hover:bg-emerald-900/50 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* محتوای تنظیمات */}
          <div className="lg:col-span-3">
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <div className="flex items-center space-x-3 space-x-reverse mb-6">
                {tabs.find(tab => tab.id === activeTab)?.icon && (
                  <div className="p-3 rounded-xl bg-emerald-500/20">
                    {React.createElement(tabs.find(tab => tab.id === activeTab).icon, { 
                      className: "w-6 h-6 text-emerald-400" 
                    })}
                  </div>
                )}
                <h2 className="text-xl font-bold text-emerald-400">
                  {tabs.find(tab => tab.id === activeTab)?.label}
                </h2>
              </div>

              {renderContent()}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Settings;