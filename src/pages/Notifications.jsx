import React, { useState } from 'react';
import { Bell, CheckCircle, AlertCircle, Info, X, Filter, Settings, Archive } from 'lucide-react';

const Notifications = ({ user }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'تسک جدید واگذار شد',
      message: 'تسک "طراحی کامپوننت دکمه" به شما واگذار شد',
      type: 'task',
      time: '۲ دقیقه پیش',
      read: false,
      important: true
    },
    {
      id: 2,
      title: 'ددلاین نزدیک',
      message: 'مهلت تحویل پروژه "طراحی رابط کاربری" فردا به پایان می‌رسد',
      type: 'deadline',
      time: '۱ ساعت پیش',
      read: false,
      important: true
    },
    {
      id: 3,
      title: 'کامنت جدید',
      message: 'علی روی تسک "پیاده‌سازی API" کامنت گذاشت',
      type: 'comment',
      time: '۲ ساعت پیش',
      read: true,
      important: false
    },
    {
      id: 4,
      title: 'پروژه تکمیل شد',
      message: 'پروژه "توسعه ماژول پرداخت" با موفقیت تکمیل شد',
      type: 'success',
      time: '۵ ساعت پیش',
      read: true,
      important: false
    },
    {
      id: 5,
      title: 'جلسه جدید',
      message: 'جلسه بررسی عملکرد فردا ساعت ۱۰ صبح تشکیل می‌شود',
      type: 'meeting',
      time: '۱ روز پیش',
      read: true,
      important: false
    },
    {
      id: 6,
      title: 'خطای سیستم',
      message: 'خطایی در سرویس ذخیره‌سازی رخ داده است',
      type: 'error',
      time: '۲ روز پیش',
      read: true,
      important: true
    },
    {
      id: 7,
      title: 'به‌روزرسانی سیستم',
      message: 'نسخه جدید پلتفرم با قابلیت‌های جدید منتشر شد',
      type: 'info',
      time: '۳ روز پیش',
      read: true,
      important: false
    },
    {
      id: 8,
      title: 'خوش آمدید',
      message: 'به پلتفرم آرکا خوش آمدید! محیط کار خود را شخصی‌سازی کنید',
      type: 'welcome',
      time: '۱ هفته پیش',
      read: true,
      important: false
    }
  ]);

  const filters = [
    { key: 'all', label: 'همه', count: notifications.length },
    { key: 'unread', label: 'خوانده نشده', count: notifications.filter(n => !n.read).length },
    { key: 'important', label: 'مهم', count: notifications.filter(n => n.important).length },
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'task':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'deadline':
        return <AlertCircle className="w-5 h-5 text-amber-500" />;
      case 'comment':
        return <Info className="w-5 h-5 text-purple-500" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'meeting':
        return <Bell className="w-5 h-5 text-cyan-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-500" />;
      case 'info':
        return <Info className="w-5 h-5 text-emerald-500" />;
      case 'welcome':
        return <Bell className="w-5 h-5 text-indigo-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'task': return 'border-r-4 border-blue-500';
      case 'deadline': return 'border-r-4 border-amber-500';
      case 'comment': return 'border-r-4 border-purple-500';
      case 'success': return 'border-r-4 border-green-500';
      case 'meeting': return 'border-r-4 border-cyan-500';
      case 'error': return 'border-r-4 border-rose-500';
      case 'info': return 'border-r-4 border-emerald-500';
      case 'welcome': return 'border-r-4 border-indigo-500';
      default: return 'border-r-4 border-gray-500';
    }
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev =>
      prev.filter(notification => notification.id !== id)
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const filteredNotifications = activeFilter === 'all' 
    ? notifications 
    : activeFilter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications.filter(n => n.important);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">اعلان‌ها</h1>
            <p className="text-emerald-300">
              {unreadCount > 0 
                ? `${unreadCount} اعلان خوانده نشده دارید` 
                : 'همه اعلان‌ها خوانده شده‌اند'
              }
            </p>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse">
            <button 
              onClick={markAllAsRead}
              className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all duration-300"
            >
              علامت‌گذاری همه как خوانده شده
            </button>
            <button 
              onClick={clearAll}
              className="px-4 py-2 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-all duration-300"
            >
              پاک کردن همه
            </button>
            <button className="p-2 rounded-xl hover:bg-emerald-900/50 transition-all duration-300">
              <Settings className="w-5 h-5 text-emerald-400" />
            </button>
          </div>
        </div>

        {/* آمار */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{notifications.length}</div>
            <div className="text-emerald-400 text-sm">کل اعلان‌ها</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{unreadCount}</div>
            <div className="text-emerald-400 text-sm">خوانده نشده</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{notifications.filter(n => n.important).length}</div>
            <div className="text-emerald-400 text-sm">مهم</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{notifications.filter(n => n.type === 'task').length}</div>
            <div className="text-emerald-400 text-sm">تسک‌ها</div>
          </div>
        </div>

        {/* فیلترها */}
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
              <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
              <input
                type="text"
                placeholder="جستجو در اعلان‌ها..."
                className="w-full rounded-xl py-2 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
              />
            </div>

          </div>
        </div>

        {/* لیست اعلان‌ها */}
        <div className="space-y-4">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300 ${getNotificationColor(notification.type)} ${
                  !notification.read ? 'bg-emerald-500/5' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 space-x-reverse flex-1">
                    <div className="p-2 rounded-xl bg-gray-700/50">
                      {getNotificationIcon(notification.type)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 space-x-reverse mb-2">
                        <h3 className={`text-lg font-bold ${
                          !notification.read ? 'text-white' : 'text-emerald-300'
                        }`}>
                          {notification.title}
                        </h3>
                        {notification.important && (
                          <span className="px-2 py-1 bg-rose-500/20 text-rose-400 rounded-full text-xs">
                            مهم
                          </span>
                        )}
                        {!notification.read && (
                          <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                        )}
                      </div>
                      
                      <p className="text-emerald-300 mb-3 leading-relaxed">
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center space-x-4 space-x-reverse text-sm text-emerald-500">
                        <span>{notification.time}</span>
                        <span className="capitalize">
                          {notification.type === 'task' ? 'تسک' :
                           notification.type === 'deadline' ? 'ددلاین' :
                           notification.type === 'comment' ? 'کامنت' :
                           notification.type === 'success' ? 'موفقیت' :
                           notification.type === 'meeting' ? 'جلسه' :
                           notification.type === 'error' ? 'خطا' :
                           notification.type === 'info' ? 'اطلاعیه' : 'خوش‌آمدگویی'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 space-x-reverse">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="p-2 rounded-lg hover:bg-emerald-500/20 transition-colors"
                        title="علامت‌گذاری как خوانده شده"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="p-2 rounded-lg hover:bg-rose-500/20 transition-colors"
                      title="حذف اعلان"
                    >
                      <X className="w-4 h-4 text-rose-400" />
                    </button>
                  </div>
                </div>

                {/* دکمه‌های اقدام */}
                {(notification.type === 'task' || notification.type === 'deadline') && (
                  <div className="flex items-center space-x-3 space-x-reverse mt-4 pt-4 border-t border-emerald-800/30">
                    <button className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all duration-300 text-sm">
                      مشاهده تسک
                    </button>
                    <button className="px-4 py-2 rounded-xl bg-gray-700/50 text-emerald-300 hover:bg-gray-700 transition-all duration-300 text-sm">
                      بعداً بررسی کنم
                    </button>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <Bell className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-emerald-400 mb-2">اعلانی وجود ندارد</h3>
              <p className="text-emerald-300">وقتی اعلان جدیدی داشته باشید، اینجا نمایش داده می‌شود</p>
            </div>
          )}
        </div>

        {/* پاورقی */}
        {filteredNotifications.length > 0 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-emerald-800/30">
            <div className="text-emerald-400 text-sm">
              نمایش {filteredNotifications.length} اعلان از {notifications.length}
            </div>
            <button className="flex items-center space-x-2 space-x-reverse text-emerald-400 hover:text-emerald-300 transition-colors">
              <Archive className="w-4 h-4" />
              <span className="text-sm">آرشیو اعلان‌های قدیمی</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Notifications;