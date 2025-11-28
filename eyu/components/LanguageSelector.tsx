import React from 'react';
import { LanguageIcon } from './icons';
import { UI_LANGUAGES } from '../constants';

// 简化的语言切换（实际项目中应该使用 i18n 库）
const LanguageSelector: React.FC = () => {
  const [currentLang, setCurrentLang] = React.useState(() => {
    const saved = localStorage.getItem('eyu_language');
    return saved || 'zh-TW';
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    setCurrentLang(lang);
    localStorage.setItem('eyu_language', lang);
    // 注意：实际应用中应该使用 i18n 库来动态切换，这里只是保存设置
  };

  return (
    <div className="flex items-center gap-2">
      <LanguageIcon className="w-5 h-5 text-gray-400" />
      <select
        value={currentLang}
        onChange={handleChange}
        className="bg-gray-800 border border-gray-600 rounded-md px-3 py-1 text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      >
        {UI_LANGUAGES.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
