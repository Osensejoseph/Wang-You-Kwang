// 多语系支持
import { UI_LANGUAGES } from './constants';

export type TranslationKey = 
  | 'app.title'
  | 'app.subtitle'
  | 'login.title'
  | 'login.subtitle'
  | 'login.email'
  | 'login.password'
  | 'login.name'
  | 'login.company'
  | 'login.submit'
  | 'login.register'
  | 'dashboard.title'
  | 'dashboard.create'
  | 'project.status.draft'
  | 'project.status.generating'
  | 'project.status.completed'
  | 'project.status.error'
  | 'config.assets.title'
  | 'config.audience.title'
  | 'config.goal.title'
  | 'config.settings.title'
  | 'generation.title'
  | 'generation.export';

const translations: Record<string, Record<TranslationKey, string>> = {
  'zh-TW': {
    'app.title': 'EYU 千人千面引擎',
    'app.subtitle': '企業級個性化行銷文案生成平台',
    'login.title': 'EYU 千人千面引擎',
    'login.subtitle': '企業級個性化行銷文案生成平台',
    'login.email': '電子郵件',
    'login.password': '密碼',
    'login.name': '姓名',
    'login.company': '公司（選填）',
    'login.submit': '登入',
    'login.register': '註冊',
    'dashboard.title': '專案列表',
    'dashboard.create': '建立新專案',
    'project.status.draft': '草稿',
    'project.status.generating': '生成中',
    'project.status.completed': '已完成',
    'project.status.error': '錯誤',
    'config.assets.title': '上傳素材（知識庫）',
    'config.audience.title': '匯入客戶名單',
    'config.goal.title': '設定行銷目的',
    'config.settings.title': '生成配置',
    'generation.title': '生成工作台',
    'generation.export': '匯出 Excel',
  },
  'en': {
    'app.title': 'EYU Personalized Engine',
    'app.subtitle': 'Enterprise-grade Personalized Marketing Copy Generation Platform',
    'login.title': 'EYU Personalized Engine',
    'login.subtitle': 'Enterprise-grade Personalized Marketing Copy Generation Platform',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.name': 'Name',
    'login.company': 'Company (Optional)',
    'login.submit': 'Login',
    'login.register': 'Register',
    'dashboard.title': 'Projects',
    'dashboard.create': 'Create New Project',
    'project.status.draft': 'Draft',
    'project.status.generating': 'Generating',
    'project.status.completed': 'Completed',
    'project.status.error': 'Error',
    'config.assets.title': 'Upload Assets (Knowledge Base)',
    'config.audience.title': 'Import Audience',
    'config.goal.title': 'Set Marketing Goal',
    'config.settings.title': 'Generation Settings',
    'generation.title': 'Generation Workspace',
    'generation.export': 'Export Excel',
  },
  // 可以继续添加其他语言...
};

let currentLanguage = 'zh-TW';

export const setLanguage = (lang: string) => {
  if (UI_LANGUAGES.find(l => l.code === lang)) {
    currentLanguage = lang;
    localStorage.setItem('eyu_language', lang);
  }
};

export const getLanguage = (): string => {
  const saved = localStorage.getItem('eyu_language');
  if (saved && UI_LANGUAGES.find(l => l.code === saved)) {
    return saved;
  }
  return currentLanguage;
};

export const t = (key: TranslationKey): string => {
  const lang = getLanguage();
  return translations[lang]?.[key] || translations['zh-TW'][key] || key;
};

// 初始化语言
if (typeof window !== 'undefined') {
  const saved = localStorage.getItem('eyu_language');
  if (saved) {
    currentLanguage = saved;
  } else {
    // 尝试从浏览器语言检测
    const browserLang = navigator.language.split('-')[0];
    const matched = UI_LANGUAGES.find(l => l.code.startsWith(browserLang));
    if (matched) {
      currentLanguage = matched.code;
    }
  }
}
