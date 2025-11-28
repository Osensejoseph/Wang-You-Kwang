// EYU 模块常量

export const SUPPORTED_LANGUAGES = [
  { code: 'zh-TW', name: '繁體中文', wordsPerMinute: 150 },
  { code: 'zh-CN', name: '简体中文', wordsPerMinute: 150 },
  { code: 'en', name: 'English', wordsPerMinute: 130 },
  { code: 'ja', name: '日本語', wordsPerMinute: 140 },
  { code: 'th', name: 'ไทย', wordsPerMinute: 120 },
  { code: 'fr', name: 'Français', wordsPerMinute: 130 },
  { code: 'de', name: 'Deutsch', wordsPerMinute: 130 },
  { code: 'es', name: 'Español', wordsPerMinute: 130 },
  { code: 'ko', name: '한국어', wordsPerMinute: 140 },
  { code: 'vi', name: 'Tiếng Việt', wordsPerMinute: 120 },
  { code: 'id', name: 'Bahasa Indonesia', wordsPerMinute: 120 },
  { code: 'pt', name: 'Português', wordsPerMinute: 130 },
  { code: 'it', name: 'Italiano', wordsPerMinute: 130 },
  { code: 'ru', name: 'Русский', wordsPerMinute: 130 },
  { code: 'ar', name: 'العربية', wordsPerMinute: 100 },
  { code: 'hi', name: 'हिन्दी', wordsPerMinute: 120 },
  { code: 'nl', name: 'Nederlands', wordsPerMinute: 130 },
  { code: 'pl', name: 'Polski', wordsPerMinute: 130 },
  { code: 'tr', name: 'Türkçe', wordsPerMinute: 130 },
  { code: 'sv', name: 'Svenska', wordsPerMinute: 130 },
];

export const UI_LANGUAGES = [
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'zh-CN', name: '简体中文' },
  { code: 'en', name: 'English' },
  { code: 'ja', name: '日本語' },
  { code: 'th', name: 'ไทย' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
  { code: 'ko', name: '한국어' },
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'id', name: 'Bahasa Indonesia' },
  { code: 'pt', name: 'Português' },
  { code: 'it', name: 'Italiano' },
  { code: 'ru', name: 'Русский' },
  { code: 'ar', name: 'العربية' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'pl', name: 'Polski' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'sv', name: 'Svenska' },
];

export const DURATION_OPTIONS = [
  { value: 1, label: '1 分鐘' },
  { value: 2, label: '2 分鐘' },
  { value: 3, label: '3 分鐘' },
  { value: 5, label: '5 分鐘' },
  { value: 10, label: '10 分鐘' },
];

export const ITEMS_PER_PAGE = 10;

export const SUPPORTED_FILE_TYPES = {
  documents: ['.pdf', '.ppt', '.pptx', '.doc', '.docx'],
  spreadsheets: ['.xlsx', '.csv'],
};
