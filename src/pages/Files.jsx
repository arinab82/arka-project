import React, { useState } from 'react';
import { Folder, File, Image, Download, Upload, MoreVertical, Search, Filter, Clock, User, Trash2, Share2 } from 'lucide-react';

const Files = ({ user }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const files = [
    {
      id: 1,
      name: 'طرح اولیه پروژه.pdf',
      type: 'pdf',
      size: '2.4 MB',
      uploadedBy: 'سارا',
      uploadDate: '۱۴۰۲/۱۱/۲۰',
      modifiedDate: '۱۴۰۲/۱۱/۲۲',
      category: 'documents'
    },
    {
      id: 2,
      name: 'لوگو اصلی.png',
      type: 'image',
      size: '1.2 MB',
      uploadedBy: 'محمد',
      uploadDate: '۱۴۰۲/۱۱/۱۸',
      modifiedDate: '۱۴۰۲/۱۱/۱۸',
      category: 'images'
    },
    {
      id: 3,
      name: 'دیتابیس پروژه.sql',
      type: 'database',
      size: '4.8 MB',
      uploadedBy: 'علی',
      uploadDate: '۱۴۰۲/۱۱/۱۵',
      modifiedDate: '۱۴۰۲/۱۱/۱۶',
      category: 'databases'
    },
    {
      id: 4,
      name: 'گزارش عملکرد.xlsx',
      type: 'spreadsheet',
      size: '3.1 MB',
      uploadedBy: 'زهرا',
      uploadDate: '۱۴۰۲/۱۱/۱۲',
      modifiedDate: '۱۴۰۲/۱۱/۱۴',
      category: 'documents'
    },
    {
      id: 5,
      name: 'ویدئو آموزش سیستم.mp4',
      type: 'video',
      size: '15.7 MB',
      uploadedBy: 'محمد',
      uploadDate: '۱۴۰۲/۱۱/۱۰',
      modifiedDate: '۱۴۰۲/۱۱/۱۰',
      category: 'videos'
    },
    {
      id: 6,
      name: 'کدهای اصلی.zip',
      type: 'archive',
      size: '8.9 MB',
      uploadedBy: 'علی',
      uploadDate: '۱۴۰۲/۱۱/۰۸',
      modifiedDate: '۱۴۰۲/۱۱/۰۹',
      category: 'archives'
    },
    {
      id: 7,
      name: 'طرح رابط کاربری.fig',
      type: 'design',
      size: '5.3 MB',
      uploadedBy: 'سارا',
      uploadDate: '۱۴۰۲/۱۱/۰۵',
      modifiedDate: '۱۴۰۲/۱۱/۰۷',
      category: 'designs'
    },
    {
      id: 8,
      name: 'مستندات API.json',
      type: 'code',
      size: '1.8 MB',
      uploadedBy: 'محمد',
      uploadDate: '۱۴۰۲/۱۱/۰۳',
      modifiedDate: '۱۴۰۲/۱۱/۰۴',
      category: 'documents'
    }
  ];

  const folders = [
    {
      id: 1,
      name: 'پروژه طراحی رابط',
      fileCount: 12,
      lastModified: '۱۴۰۲/۱۱/۲۲',
      shared: true
    },
    {
      id: 2,
      name: 'توسعه بک‌اند',
      fileCount: 8,
      lastModified: '۱۴۰۲/۱۱/۲۰',
      shared: false
    },
    {
      id: 3,
      name: 'مستندات فنی',
      fileCount: 15,
      lastModified: '۱۴۰۲/۱۱/۱۸',
      shared: true
    },
    {
      id: 4,
      name: 'منابع طراحی',
      fileCount: 6,
      lastModified: '۱۴۰۲/۱۱/۱۵',
      shared: false
    }
  ];

  const categories = [
    { key: 'all', label: 'همه فایل‌ها', count: files.length, icon: Folder },
    { key: 'documents', label: 'اسناد', count: files.filter(f => f.category === 'documents').length, icon: File },
    { key: 'images', label: 'تصاویر', count: files.filter(f => f.category === 'images').length, icon: Image },
    { key: 'videos', label: 'ویدئوها', count: files.filter(f => f.category === 'videos').length, icon: File },
    { key: 'designs', label: 'فایل‌های طراحی', count: files.filter(f => f.category === 'designs').length, icon: File },
    { key: 'archives', label: 'آرشیوها', count: files.filter(f => f.category === 'archives').length, icon: File },
    { key: 'databases', label: 'دیتابیس', count: files.filter(f => f.category === 'databases').length, icon: File },
  ];

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf':
        return <File className="w-6 h-6 text-rose-500" />;
      case 'image':
        return <Image className="w-6 h-6 text-emerald-500" />;
      case 'video':
        return <File className="w-6 h-6 text-purple-500" />;
      case 'spreadsheet':
        return <File className="w-6 h-6 text-green-500" />;
      case 'database':
        return <File className="w-6 h-6 text-amber-500" />;
      case 'archive':
        return <File className="w-6 h-6 text-orange-500" />;
      case 'design':
        return <File className="w-6 h-6 text-pink-500" />;
      case 'code':
        return <File className="w-6 h-6 text-blue-500" />;
      default:
        return <File className="w-6 h-6 text-gray-500" />;
    }
  };

  const getFileTypeLabel = (type) => {
    switch (type) {
      case 'pdf': return 'PDF';
      case 'image': return 'تصویر';
      case 'video': return 'ویدئو';
      case 'spreadsheet': return 'اکسل';
      case 'database': return 'دیتابیس';
      case 'archive': return 'آرشیو';
      case 'design': return 'طراحی';
      case 'code': return 'کد';
      default: return 'فایل';
    }
  };

  const filteredFiles = activeCategory === 'all' 
    ? files 
    : files.filter(file => file.category === activeCategory);

  const filteredFolders = folders; // می‌تونی فیلتر برای فولدرها هم اضافه کنی

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-gray-900 to-slate-900 py-8">
      <div className="container mx-auto px-6">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400 mb-2">فایل‌ها</h1>
            <p className="text-emerald-300">مدیریت و سازماندهی تمام فایل‌های پروژه</p>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-medium flex items-center space-x-2 space-x-reverse transition-all duration-300 hover:scale-105">
              <Upload className="w-5 h-5" />
              <span>آپلود فایل</span>
            </button>
            <button className="px-6 py-3 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-all duration-300 flex items-center space-x-2 space-x-reverse">
              <Folder className="w-5 h-5" />
              <span>پوشه جدید</span>
            </button>
          </div>
        </div>

        {/* آمار */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{files.length}</div>
            <div className="text-emerald-400 text-sm">کل فایل‌ها</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">۴۲.۳ MB</div>
            <div className="text-emerald-400 text-sm">حجم کل</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">{folders.length}</div>
            <div className="text-emerald-400 text-sm">پوشه‌ها</div>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30">
            <div className="text-2xl font-bold text-white mb-1">۸۵٪</div>
            <div className="text-emerald-400 text-sm">فضای آزاد</div>
          </div>
        </div>

        {/* دسته‌بندی‌ها و جستجو */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4 space-x-reverse">
            
            {/* دسته‌بندی‌ها */}
            <div className="flex flex-wrap gap-2 flex-1">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.key}
                    onClick={() => setActiveCategory(category.key)}
                    className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      activeCategory === category.key
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gray-700/50 text-emerald-300 hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{category.label} ({category.count})</span>
                  </button>
                );
              })}
            </div>

            {/* جستجو */}
            <div className="relative lg:w-64">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-emerald-500" />
              <input
                type="text"
                placeholder="جستجو در فایل‌ها..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl py-2 pr-12 pl-4 bg-gray-700/50 border border-emerald-800/30 text-white placeholder-emerald-500 focus:bg-gray-700 focus:border-emerald-500 transition-all duration-300"
              />
            </div>

          </div>
        </div>

        {/* پوشه‌ها */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-emerald-400 mb-6">پوشه‌ها</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredFolders.map((folder) => (
              <div key={folder.id} className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-emerald-800/30 hover:border-emerald-600/50 transition-all duration-300 hover:scale-105">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-emerald-500/20">
                    <Folder className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    {folder.shared && (
                      <Share2 className="w-4 h-4 text-blue-400" />
                    )}
                    <button className="p-1 rounded-lg hover:bg-gray-700/50 transition-colors">
                      <MoreVertical className="w-4 h-4 text-emerald-500" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{folder.name}</h3>
                
                <div className="flex items-center justify-between text-sm text-emerald-400">
                  <span>{folder.fileCount} فایل</span>
                  <span>{folder.lastModified}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* فایل‌ها */}
        <div>
          <h2 className="text-xl font-bold text-emerald-400 mb-6">فایل‌های اخیر</h2>
          
          {filteredFiles.length > 0 ? (
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-emerald-800/30 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-emerald-800/30">
                      <th className="text-right pb-4 px-6 text-emerald-400 font-medium">نام فایل</th>
                      <th className="text-right pb-4 px-6 text-emerald-400 font-medium">نوع</th>
                      <th className="text-right pb-4 px-6 text-emerald-400 font-medium">سایز</th>
                      <th className="text-right pb-4 px-6 text-emerald-400 font-medium">آخرین تغییر</th>
                      <th className="text-right pb-4 px-6 text-emerald-400 font-medium">اقدامات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFiles.map((file) => (
                      <tr key={file.id} className="border-b border-emerald-800/10 last:border-0 hover:bg-gray-700/30 transition-all duration-300">
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3 space-x-reverse">
                            {getFileIcon(file.type)}
                            <div>
                              <div className="text-white font-medium">{file.name}</div>
                              <div className="text-emerald-400 text-sm">
                                آپلود شده توسط {file.uploadedBy}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-emerald-400">
                          {getFileTypeLabel(file.type)}
                        </td>
                        <td className="py-4 px-6 text-emerald-400">
                          {file.size}
                        </td>
                        <td className="py-4 px-6 text-emerald-400">
                          {file.modifiedDate}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2 space-x-reverse justify-end">
                            <button className="p-2 rounded-lg hover:bg-emerald-500/20 transition-colors" title="دانلود">
                              <Download className="w-4 h-4 text-emerald-400" />
                            </button>
                            <button className="p-2 rounded-lg hover:bg-blue-500/20 transition-colors" title="اشتراک‌گذاری">
                              <Share2 className="w-4 h-4 text-blue-400" />
                            </button>
                            <button className="p-2 rounded-lg hover:bg-rose-500/20 transition-colors" title="حذف">
                              <Trash2 className="w-4 h-4 text-rose-400" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <Folder className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-emerald-400 mb-2">فایلی یافت نشد</h3>
              <p className="text-emerald-300">هیچ فایلی در این دسته‌بندی وجود ندارد</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Files;