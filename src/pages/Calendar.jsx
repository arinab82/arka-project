import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, MoreVertical, Clock, Users, CheckCircle, Calendar as CalendarIcon } from 'lucide-react';

const Calendar = ({ user }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('month');
  const [showEventForm, setShowEventForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    duration: '60',
    category: 'meeting',
    description: ''
  });

  // تولید تقویم فارسی
  const getPersianMonthName = (month) => {
    const months = [
      'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
      'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];
    return months[month];
  };

  const categories = [
    { id: 'meeting', name: 'جلسه', color: 'bg-blue-500/20 text-blue-400' },
    { id: 'deadline', name: 'ددلاین', color: 'bg-rose-500/20 text-rose-400' },
    { id: 'task', name: 'تسک', color: 'bg-emerald-500/20 text-emerald-400' },
    { id: 'reminder', name: 'یادآوری', color: 'bg-amber-500/20 text-amber-400' },
    { id: 'other', name: 'سایر', color: 'bg-purple-500/20 text-purple-400' }
  ];

  const events = [
    {
      id: 1,
      title: 'جلسه تیم توسعه',
      date: '1402-11-20',
      time: '10:00',
      duration: 60,
      category: 'meeting',
      participants: ['علی', 'سارا', 'محمد']
    },
    {
      id: 2,
      title: 'تست نهایی پروژه',
      date: '1402-11-22',
      time: '14:00',
      duration: 120,
      category: 'task',
      participants: ['زهرا', 'رضا']
    },
    {
      id: 3,
      title: 'تحویل فاز اول',
      date: '1402-11-25',
      time: '23:59',
      category: 'deadline',
      participants: []
    }
  ];

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (view === 'month') {
      newDate.setMonth(newDate.getMonth() + direction);
    } else if (view === 'week') {
      newDate.setDate(newDate.getDate() + (direction * 7));
    } else {
      newDate.setDate(newDate.getDate() + direction);
    }
    setCurrentDate(newDate);
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    const event = {
      id: Date.now(),
      ...newEvent,
      participants: []
    };
    
    // در اینجا event به لیست events اضافه می‌شود
    console.log('رویداد جدید:', event);
    
    setNewEvent({
      title: '',
      date: '',
      time: '',
      duration: '60',
      category: 'meeting',
      description: ''
    });
    setShowEventForm(false);
  };

  const renderMonthView = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days = [];
    
    // روزهای خالی قبل از ماه
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    // روزهای ماه
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    const dayEvents = (day) => {
      return events.filter(event => {
        const eventDate = event.date.split('-');
        return parseInt(eventDate[2]) === day && 
               parseInt(eventDate[1]) === (month + 1) && 
               parseInt(eventDate[0]) === year;
      });
    };

    return (
      <div className="bg-gray-700/30 rounded-2xl p-6">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map(day => (
            <div key={day} className="text-center py-3 text-emerald-400 font-bold">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => (
            <div
              key={index}
              className={`min-h-[100px] p-2 rounded-xl border transition-all duration-300 ${
                day ? 
                'border-emerald-800/30 bg-gray-800/50 hover:border-emerald-600/50 cursor-pointer' : 
                'border-transparent'
              }`}
            >
              {day && (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${
                      day === new Date().getDate() && month === new Date().getMonth() ?
                      'text-emerald-400' : 'text-white'
                    }`}>
                      {day}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    {dayEvents(day).slice(0, 2).map(event => {
                      const category = categories.find(cat => cat.id === event.category);
                      return (
                        <div
                          key={event.id}
                          className={`text-xs p-1 rounded text-right ${category?.color}`}
                        >
                          {event.title}
                        </div>
                      );
                    })}
                    {dayEvents(day).length > 2 && (
                      <div className="text-xs text-emerald-400 text-center">
                        +{dayEvents(day).length - 2} بیشتر
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderUpcomingEvents = () => (
    <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
      <h3 className="text-lg font-bold text-emerald-400 mb-4">رویدادهای پیش‌رو</h3>
      <div className="space-y-3">
        {events.slice(0, 5).map(event => {
          const category = categories.find(cat => cat.id === event.category);
          return (
            <div key={event.id} className="flex items-start space-x-3 space-x-reverse p-3 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-all duration-300">
              <div className={`w-3 h-3 rounded-full mt-2 ${
                event.category === 'meeting' ? 'bg-blue-500' :
                event.category === 'deadline' ? 'bg-rose-500' :
                event.category === 'task' ? 'bg-emerald-500' :
                event.category === 'reminder' ? 'bg-amber-500' : 'bg-purple-500'
              }`} />
              <div className="flex-1">
                <div className="text-white font-medium mb-1">{event.title}</div>
                <div className="flex items-center space-x-4 space-x-reverse text-sm text-emerald-400">
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  {event.participants.length > 0 && (
                    <div className="flex items-center space-x-1 space-x-reverse">
                      <Users className="w-4 h-4" />
                      <span>{event.participants.length} نفر</span>
                    </div>
                  )}
                  <span className={`px-2 py-1 rounded-full text-xs ${category?.color}`}>
                    {category?.name}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">تقویم</h1>
            <p className="text-emerald-300">مدیریت زمان و برنامه‌ریزی جلسات</p>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="flex items-center space-x-2 space-x-reverse bg-gray-800/50 rounded-xl p-1">
              {['month', 'week', 'day'].map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    view === v 
                      ? 'bg-emerald-500 text-white' 
                      : 'text-emerald-300 hover:text-white'
                  }`}
                >
                  {v === 'month' ? 'ماه' : v === 'week' ? 'هفته' : 'روز'}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setShowEventForm(true)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105"
            >
              <Plus className="w-5 h-5" />
              <span>رویداد جدید</span>
            </button>
          </div>
        </div>

        {/* فرم اضافه کردن رویداد */}
        {showEventForm && (
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
            <h3 className="text-xl font-bold text-emerald-400 mb-4">رویداد جدید</h3>
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="عنوان رویداد"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <select
                  value={newEvent.category}
                  onChange={(e) => setNewEvent({...newEvent, category: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
                  required
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <input
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
                  required
                />
                <select
                  value={newEvent.duration}
                  onChange={(e) => setNewEvent({...newEvent, duration: e.target.value})}
                  className="rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white focus:border-emerald-500 transition-all duration-300"
                >
                  <option value="30">30 دقیقه</option>
                  <option value="60">1 ساعت</option>
                  <option value="90">1.5 ساعت</option>
                  <option value="120">2 ساعت</option>
                </select>
              </div>

              <textarea
                placeholder="توضیحات رویداد"
                value={newEvent.description}
                onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                rows="3"
                className="w-full rounded-xl py-3 px-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300 resize-none"
              />

              <div className="flex items-center space-x-3 space-x-reverse">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium transition-all duration-300"
                >
                  ایجاد رویداد
                </button>
                <button
                  type="button"
                  onClick={() => setShowEventForm(false)}
                  className="px-6 py-3 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-all duration-300"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ناوبری تاریخ */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4 space-x-reverse">
            <button 
              onClick={() => navigateDate(-1)}
              className="p-2 rounded-xl hover:bg-emerald-900/50 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6 text-emerald-400" />
            </button>
            
            <button 
              onClick={() => navigateDate(1)}
              className="p-2 rounded-xl hover:bg-emerald-900/50 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-emerald-400" />
            </button>
          </div>
          
          <h2 className="text-2xl font-bold text-emerald-400">
            {getPersianMonthName(currentDate.getMonth())} {currentDate.getFullYear()}
          </h2>
          
          <button 
            onClick={() => setCurrentDate(new Date())}
            className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all duration-300"
          >
            امروز
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* تقویم اصلی */}
          <div className="lg:col-span-2">
            {renderMonthView()}
          </div>

          {/* سایدبار */}
          <div className="space-y-6">
            {renderUpcomingEvents()}
            
            {/* دسته‌بندی‌ها */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <h3 className="text-lg font-bold text-emerald-400 mb-4">دسته‌بندی‌ها</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <div key={category.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-700/30">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <div className={`w-3 h-3 rounded-full ${
                        category.id === 'meeting' ? 'bg-blue-500' :
                        category.id === 'deadline' ? 'bg-rose-500' :
                        category.id === 'task' ? 'bg-emerald-500' :
                        category.id === 'reminder' ? 'bg-amber-500' : 'bg-purple-500'
                      }`} />
                      <span className="text-emerald-300 text-sm">{category.name}</span>
                    </div>
                    <span className="text-emerald-400 text-sm">
                      {events.filter(event => event.category === category.id).length}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* آمار سریع */}
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
              <h3 className="text-lg font-bold text-emerald-400 mb-4">آمار این ماه</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-300">جلسات</span>
                  <span className="text-white font-bold">۸</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-300">ددلاین‌ها</span>
                  <span className="text-white font-bold">۳</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-300">رویدادهای تیمی</span>
                  <span className="text-white font-bold">۵</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-300">ساعات کاری</span>
                  <span className="text-white font-bold">۱۴۰</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Calendar;