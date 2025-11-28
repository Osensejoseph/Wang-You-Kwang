import { SUPPORTED_LANGUAGES, Language } from './types-eyu';

export const EYU_CONSTANTS = {
  PAGE_SIZE: 10,
  MAX_FILE_SIZE: 50 * 1024 * 1024, // 50MB
  MAX_CUSTOMER_RECORDS: 10000,
  DEFAULT_TEMPERATURE: 0.7,
  API_TIMEOUT: 30000,
  BATCH_SIZE: 10,
};

export const DURATION_OPTIONS = [
  { value: 1, label: '1 分鐘' },
  { value: 2, label: '2 分鐘' },
  { value: 3, label: '3 分鐘' },
  { value: 5, label: '5 分鐘' },
  { value: 10, label: '10 分鐘' },
];

export const FILE_TYPES = {
  PDF: {
    accept: '.pdf',
    maxSize: EYU_CONSTANTS.MAX_FILE_SIZE,
    icon: '📄',
  },
  PPT: {
    accept: '.ppt,.pptx',
    maxSize: EYU_CONSTANTS.MAX_FILE_SIZE,
    icon: '📊',
  },
  WORD: {
    accept: '.doc,.docx',
    maxSize: EYU_CONSTANTS.MAX_FILE_SIZE,
    icon: '📝',
  },
  EXCEL: {
    accept: '.xlsx,.csv',
    maxSize: EYU_CONSTANTS.MAX_FILE_SIZE,
    icon: '📊',
  },
};

export { SUPPORTED_LANGUAGES };

export const getLanguageByCode = (code: string): Language | undefined => {
  return SUPPORTED_LANGUAGES.find(lang => lang.code === code);
};

export const calculateWordCount = (duration: number, languageCode: string): number => {
  const language = getLanguageByCode(languageCode);
  return duration * (language?.wordsPerMinute || 140);
};

// UI Translation strings
export const UI_STRINGS = {
  'zh-TW': {
    appName: 'EYU 千人千面引擎',
    dashboard: '儀表板',
    projects: '專案列表',
    createProject: '建立新專案',
    projectName: '專案名稱',
    projectDescription: '專案描述',
    knowledgeBase: '知識庫',
    customerData: '客戶名單',
    strategy: '行銷策略',
    generation: '生成配置',
    workspace: '工作台',
    export: '匯出',
    logout: '登出',
    login: '登入',
    register: '註冊',
    email: '電子郵件',
    password: '密碼',
    companyName: '公司名稱',
    uploadFile: '上傳檔案',
    uploadURL: '輸入網址',
    selectLanguage: '選擇語言',
    selectDuration: '選擇時長',
    generateAll: '全部生成',
    generatePage: '生成本頁',
    downloadExcel: '下載 Excel',
    status: '狀態',
    actions: '操作',
    name: '姓名',
    tags: '標籤',
    content: '生成內容',
    edit: '編輯',
    regenerate: '重新生成',
    save: '儲存',
    cancel: '取消',
    delete: '刪除',
    confirm: '確認',
    loading: '載入中...',
    processing: '處理中...',
    success: '成功',
    error: '錯誤',
    draft: '草稿',
    completed: '已完成',
    generating: '生成中',
  },
  'en': {
    appName: 'EYU Personalized Marketing Engine',
    dashboard: 'Dashboard',
    projects: 'Projects',
    createProject: 'Create New Project',
    projectName: 'Project Name',
    projectDescription: 'Project Description',
    knowledgeBase: 'Knowledge Base',
    customerData: 'Customer Data',
    strategy: 'Marketing Strategy',
    generation: 'Generation Config',
    workspace: 'Workspace',
    export: 'Export',
    logout: 'Logout',
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    companyName: 'Company Name',
    uploadFile: 'Upload File',
    uploadURL: 'Enter URL',
    selectLanguage: 'Select Language',
    selectDuration: 'Select Duration',
    generateAll: 'Generate All',
    generatePage: 'Generate Current Page',
    downloadExcel: 'Download Excel',
    status: 'Status',
    actions: 'Actions',
    name: 'Name',
    tags: 'Tags',
    content: 'Generated Content',
    edit: 'Edit',
    regenerate: 'Regenerate',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    confirm: 'Confirm',
    loading: 'Loading...',
    processing: 'Processing...',
    success: 'Success',
    error: 'Error',
    draft: 'Draft',
    completed: 'Completed',
    generating: 'Generating',
  },
};
