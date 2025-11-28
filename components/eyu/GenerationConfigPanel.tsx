import React, { useState } from 'react';
import type { GenerationConfig } from '../../types-eyu';
import { SUPPORTED_LANGUAGES, DURATION_OPTIONS, calculateWordCount } from '../../constants-eyu';

interface GenerationConfigPanelProps {
  config: GenerationConfig;
  onConfigChange: (config: GenerationConfig) => void;
  onContinue: () => void;
}

const GenerationConfigPanel: React.FC<GenerationConfigPanelProps> = ({
  config,
  onConfigChange,
  onContinue,
}) => {
  const [contentLanguageCode, setContentLanguageCode] = useState(
    config.contentLanguage?.code || 'zh-TW'
  );
  const [duration, setDuration] = useState(config.duration || 3);
  const [customPrompt, setCustomPrompt] = useState(config.customPrompt || '');

  const handleLanguageChange = (languageCode: string) => {
    const language = SUPPORTED_LANGUAGES.find((l) => l.code === languageCode);
    if (!language) return;

    setContentLanguageCode(languageCode);
    const wordCount = calculateWordCount(duration, languageCode);

    onConfigChange({
      ...config,
      contentLanguage: language,
      wordCount,
    });
  };

  const handleDurationChange = (newDuration: number) => {
    setDuration(newDuration);
    const wordCount = calculateWordCount(newDuration, contentLanguageCode);

    onConfigChange({
      ...config,
      duration: newDuration,
      wordCount,
    });
  };

  const handleCustomPromptChange = (prompt: string) => {
    setCustomPrompt(prompt);
    onConfigChange({
      ...config,
      customPrompt: prompt,
    });
  };

  const wordCount = calculateWordCount(duration, contentLanguageCode);

  return (
    <div className="space-y-6">
      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">生成配置</h3>
        <p className="text-gray-400 text-sm mb-6">
          設定生成內容的語言和長度參數
        </p>

        <div className="space-y-6">
          {/* Content Language */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              內容語言 *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {SUPPORTED_LANGUAGES.slice(0, 8).map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                    contentLanguageCode === lang.code
                      ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300'
                      : 'border-gray-600 bg-gray-900/30 text-gray-300 hover:border-gray-500'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>

            <div className="mt-3">
              <select
                value={contentLanguageCode}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="" disabled>
                  更多語言...
                </option>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              內容時長 / 閱讀長度 *
            </label>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {DURATION_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleDurationChange(option.value)}
                  className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                    duration === option.value
                      ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300'
                      : 'border-gray-600 bg-gray-900/30 text-gray-300 hover:border-gray-500'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="mt-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-300">預估字數：</span>
                <span className="text-cyan-300 font-bold text-lg">
                  約 {wordCount} 字
                </span>
              </div>
            </div>
          </div>

          {/* Custom Prompt (Optional) */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              自訂提示詞（選填）
            </label>
            <p className="text-xs text-gray-400 mb-3">
              進階選項：您可以添加額外的指引來微調生成結果的風格和格式
            </p>
            <textarea
              value={customPrompt}
              onChange={(e) => handleCustomPromptChange(e.target.value)}
              rows={4}
              placeholder="例如：請用輕鬆親切的語氣、多使用比喻、加入具體案例..."
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
            />
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-6">
        <h4 className="text-lg font-bold text-white mb-4">配置摘要</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-gray-400 block mb-1">內容語言</span>
            <span className="text-white font-medium">
              {SUPPORTED_LANGUAGES.find((l) => l.code === contentLanguageCode)?.name}
            </span>
          </div>
          <div>
            <span className="text-gray-400 block mb-1">內容時長</span>
            <span className="text-white font-medium">{duration} 分鐘</span>
          </div>
          <div>
            <span className="text-gray-400 block mb-1">目標字數</span>
            <span className="text-white font-medium">約 {wordCount} 字</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onContinue}
          className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold rounded-lg transition-all"
        >
          前往工作台
        </button>
      </div>
    </div>
  );
};

export default GenerationConfigPanel;
