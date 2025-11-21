export const userRoles = {
  PROJECT_MANAGER: 'مدیر پروژه',
  FRONTEND_DEV: 'توسعه‌دهنده فرانت‌اند',
  BACKEND_DEV: 'توسعه‌دهنده بک‌اند',
  DEVOPS: 'مهندس DevOps',
  QA_TESTER: 'تست‌کننده',
  UI_UX_DESIGNER: 'طراح UI/UX'
};

export const projectTypes = {
  WEB_APP: 'وب اپلیکیشن',
  MOBILE_APP: 'اپلیکیشن موبایل',
  API_SERVICE: 'سرویس API',
  LIBRARY: 'کتابخانه',
  MICROSERVICE: 'میکروسرویس'
};

export const projectPhases = {
  ANALYSIS: 'تحلیل و طراحی',
  DEVELOPMENT: 'توسعه',
  TESTING: 'تست',
  DEPLOYMENT: 'استقرار',
  MAINTENANCE: 'نگهداری'
};

export const taskTypes = {
  FEATURE: 'قابلیت جدید',
  BUG: 'رفع خطا',
  REFACTOR: 'بازنویسی کد',
  TEST: 'تست',
  DEPLOY: 'استقرار',
  DOCUMENTATION: 'مستندسازی'
};

export const taskPriorities = {
  CRITICAL: 'بحرانی',
  HIGH: 'بالا',
  MEDIUM: 'متوسط',
  LOW: 'پایین'
};

// تیم‌های توسعه
export const mockTeams = [
  {
    id: 1,
    name: 'تیم فرانت‌اند',
    description: 'تیم توسعه رابط کاربری و تجربه کاربری',
    technology: 'React, TypeScript, Tailwind',
    lead: 'علی محمدی',
    members: [
      {
        id: 101,
        name: 'علی محمدی',
        role: userRoles.FRONTEND_DEV,
        avatar: 'ع',
        skills: ['React', 'TypeScript', 'CSS', 'UI/UX'],
        workload: 75
      },
      {
        id: 102,
        name: 'سارا احمدی',
        role: userRoles.FRONTEND_DEV,
        avatar: 'س',
        skills: ['Vue.js', 'JavaScript', 'SASS'],
        workload: 60
      },
      {
        id: 103,
        name: 'رضا کریمی',
        role: userRoles.UI_UX_DESIGNER,
        avatar: 'ر',
        skills: ['Figma', 'Adobe XD', 'Prototyping'],
        workload: 45
      }
    ]
  },
  {
    id: 2,
    name: 'تیم بک‌اند',
    description: 'تیم توسعه سرویس‌ها و API',
    technology: 'Node.js, Python, PostgreSQL',
    lead: 'محمد حسینی',
    members: [
      {
        id: 201,
        name: 'محمد حسینی',
        role: userRoles.BACKEND_DEV,
        avatar: 'م',
        skills: ['Node.js', 'Express', 'MongoDB'],
        workload: 80
      },
      {
        id: 202,
        name: 'فاطمه زاهدی',
        role: userRoles.BACKEND_DEV,
        avatar: 'ف',
        skills: ['Python', 'Django', 'PostgreSQL'],
        workload: 70
      },
      {
        id: 203,
        name: 'امیر عباسی',
        role: userRoles.DEVOPS,
        avatar: 'ا',
        skills: ['Docker', 'Kubernetes', 'AWS'],
        workload: 55
      }
    ]
  },
  {
    id: 3,
    name: 'تیم کنترل کیفیت',
    description: 'تیم تست و تضمین کیفیت',
    technology: 'Jest, Cypress, Selenium',
    lead: 'نازنین رضوی',
    members: [
      {
        id: 301,
        name: 'نازنین رضوی',
        role: userRoles.QA_TESTER,
        avatar: 'ن',
        skills: ['Manual Testing', 'Test Planning'],
        workload: 65
      },
      {
        id: 302,
        name: 'کامیار جعفری',
        role: userRoles.QA_TESTER,
        avatar: 'ک',
        skills: ['Automation', 'Cypress', 'Selenium'],
        workload: 50
      }
    ]
  }
];

// پروژه‌های نمونه
export const mockProjects = [
  {
    id: 1,
    name: 'سیستم مدیریت مشتریان',
    description: 'توسعه یک پنل مدیریتی جامع برای مدیریت مشتریان و گزارش‌گیری',
    type: projectTypes.WEB_APP,
    status: 'در حال توسعه',
    currentPhase: projectPhases.DEVELOPMENT,
    startDate: '۱۴۰۲/۱۰/۰۱',
    deadline: '۱۴۰۲/۱۲/۳۰',
    progress: 65,
    budget: 50000000,
    technologyStack: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    repository: 'https://github.com/company/crm-system',
    teams: [1, 2, 3],
    manager: 'احمد رضایی'
  },
  {
    id: 2,
    name: 'اپلیکیشن موبایل فروشگاه',
    description: 'توسعه اپلیکیشن موبایل برای پلتفرم فروش آنلاین',
    type: projectTypes.MOBILE_APP,
    status: 'در حال تحلیل',
    currentPhase: projectPhases.ANALYSIS,
    startDate: '۱۴۰۲/۱۱/۱۵',
    deadline: '۱۴۰۳/۰۳/۱۵',
    progress: 25,
    budget: 75000000,
    technologyStack: ['React Native', 'Firebase', 'Stripe'],
    repository: 'https://github.com/company/mobile-app',
    teams: [1, 3],
    manager: 'زهرا محمدی'
  },
  {
    id: 3,
    name: 'سرویس پرداخت یکپارچه',
    description: 'پیاده‌سازی درگاه پرداخت اختصاصی با قابلیت‌های پیشرفته',
    type: projectTypes.API_SERVICE,
    status: 'تکمیل شده',
    currentPhase: projectPhases.MAINTENANCE,
    startDate: '۱۴۰۲/۰۸/۰۱',
    deadline: '۱۴۰۲/۱۰/۳۰',
    progress: 100,
    budget: 30000000,
    technologyStack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    repository: 'https://github.com/company/payment-service',
    teams: [2],
    manager: 'مهدی کریمی'
  }
];

// اسپرینت‌های جاری
export const mockSprints = [
  {
    id: 1,
    name: 'اسپرینت ۱۲ - قابلیت‌های گزارش‌گیری',
    projectId: 1,
    startDate: '۱۴۰۲/۱۱/۲۰',
    endDate: '۱۴۰۲/۱۲/۰۵',
    goal: 'پیاده‌سازی ماژول گزارش‌گیری پیشرفته و داشبورد مدیریتی',
    velocity: 45,
    completedPoints: 32,
    status: 'در حال انجام'
  },
  {
    id: 2,
    name: 'اسپرینت ۵ - احراز هویت و پروفایل',
    projectId: 2,
    startDate: '۱۴۰۲/۱۱/۲۵',
    endDate: '۱۴۰۲/۱۲/۱۰',
    goal: 'پیاده‌سازی سیستم احراز هویت و مدیریت پروفایل کاربران',
    velocity: 35,
    completedPoints: 15,
    status: 'در حال انجام'
  }
];

// تسک‌های نمونه
export const mockTasks = [
  {
    id: 1,
    title: 'طراحی کامپوننت جدول کاربران',
    description: 'پیاده‌سازی کامپوننت جدول با قابلیت‌های جستجو، فیلتر و مرتب‌سازی',
    type: taskTypes.FEATURE,
    priority: taskPriorities.HIGH,
    status: 'in-progress',
    assignee: 'سارا',
    project: 'سیستم مدیریت مشتریان',
    dueDate: '۱۴۰۲/۱۱/۲۷',
    storyPoints: 5,
    estimatedHours: 16,
    loggedHours: 8
  },
  {
    id: 2,
    title: 'رفع خطای CORS در API کاربران',
    description: 'رفع مشکل CORS در endpointهای مدیریت کاربران',
    type: taskTypes.BUG,
    priority: taskPriorities.CRITICAL,
    status: 'completed',
    assignee: 'محمد',
    project: 'سیستم مدیریت مشتریان',
    dueDate: '۱۴۰۲/۱۱/۲۲',
    storyPoints: 3,
    estimatedHours: 8,
    loggedHours: 6
  },
  {
    id: 3,
    title: 'تست یکپارچگی صفحه لاگین',
    description: 'نوشتن تست‌های end-to-end برای فرآیند لاگین',
    type: taskTypes.TEST,
    priority: taskPriorities.MEDIUM,
    status: 'pending',
    assignee: 'نازنین',
    project: 'اپلیکیشن موبایل فروشگاه',
    dueDate: '۱۴۰۲/۱۲/۰۵',
    storyPoints: 2,
    estimatedHours: 12,
    loggedHours: 0
  },
  {
    id: 4,
    title: 'بهینه‌سازی queryهای دیتابیس',
    description: 'بهینه‌سازی queryهای مربوط به گزارش‌گیری برای بهبود عملکرد',
    type: taskTypes.REFACTOR,
    priority: taskPriorities.MEDIUM,
    status: 'pending',
    assignee: 'فاطمه',
    project: 'سیستم مدیریت مشتریان',
    dueDate: '۱۴۰۲/۱۲/۰۱',
    storyPoints: 8,
    estimatedHours: 24,
    loggedHours: 0
  }
];

// مخازن کد
export const mockRepositories = [
  {
    id: 1,
    name: 'crm-system',
    description: 'سیستم مدیریت مشتریان',
    url: 'https://github.com/company/crm-system',
    projectId: 1,
    technology: 'React, Node.js, PostgreSQL',
    lastCommit: {
      message: 'اضافه کردن کامپوننت گزارش‌گیری',
      author: 'علی محمدی',
      date: '۱۴۰۲/۱۱/۲۴ ۱۴:۳۰',
      hash: 'a1b2c3d4'
    },
    branches: ['main', 'develop', 'feature/user-table'],
    openPRs: 3,
    issues: 12
  },
  {
    id: 2,
    name: 'mobile-app',
    description: 'اپلیکیشن موبایل فروشگاه',
    url: 'https://github.com/company/mobile-app',
    projectId: 2,
    technology: 'React Native, Firebase',
    lastCommit: {
      message: 'پیاده‌سازی صفحه پروفایل',
      author: 'سارا احمدی',
      date: '۱۴۰۲/۱۱/۲۳ ۱۶:۴۵',
      hash: 'e5f6g7h8'
    },
    branches: ['main', 'develop', 'feature/authentication'],
    openPRs: 5,
    issues: 8
  }
];

// استقرارها
export const mockDeployments = [
  {
    id: 1,
    projectId: 1,
    environment: 'production',
    version: 'v1.2.3',
    status: 'موفق',
    deployedBy: 'امیر عباسی',
    deployedAt: '۱۴۰۲/۱۱/۲۲ ۱۰:۱۵',
    commit: 'a1b2c3d4',
    changes: 'رفع خطاهای گزارش‌گیری - اضافه شدن فیلترهای جدید'
  },
  {
    id: 2,
    projectId: 2,
    environment: 'staging',
    version: 'v0.5.0',
    status: 'در حال استقرار',
    deployedBy: 'امیر عباسی',
    deployedAt: '۱۴۰۲/۱۱/۲۴ ۰۹:۳۰',
    commit: 'e5f6g7h8',
    changes: 'اضافه شدن صفحه احراز هویت - بهبود performance'
  }
];