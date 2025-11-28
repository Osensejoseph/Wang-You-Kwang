import React, { useState, useEffect } from 'react';
import { UploadIcon, UsersIcon, SparklesIcon, SettingsIcon, LoadingSpinner, XIcon, CheckIcon } from './icons';
import { uploadAsset, getAssets, deleteAsset, uploadAudience, getAIGoalRecommendations } from '../services/apiService';
import { SUPPORTED_LANGUAGES, DURATION_OPTIONS } from '../constants';
import type { Project, Asset, AIGoalRecommendation, GenerationConfig } from '../types';

interface ProjectConfigProps {
  project: Project;
  onConfigComplete: (config: GenerationConfig) => void;
  onBack: () => void;
}

const ProjectConfig: React.FC<ProjectConfigProps> = ({ project, onConfigComplete, onBack }) => {
  const [step, setStep] = useState<'assets' | 'audience' | 'goal' | 'settings'>('assets');
  const [assets, setAssets] = useState<Asset[]>([]);
  const [audienceFile, setAudienceFile] = useState<File | null>(null);
  const [audiencePreview, setAudiencePreview] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<AIGoalRecommendation[]>([]);
  const [selectedGoal, setSelectedGoal] = useState('');
  const [customGoal, setCustomGoal] = useState('');
  const [language, setLanguage] = useState('zh-TW');
  const [duration, setDuration] = useState(3);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAssets();
  }, [project.id]);

  const loadAssets = async () => {
    try {
      const data = await getAssets(project.id);
      setAssets(data);
    } catch (error) {
      console.error('加载素材失败:', error);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsLoading(true);
      setError('');
      const asset = await uploadAsset(project.id, file, 'file');
      setAssets([...assets, asset]);
    } catch (err) {
      setError(err instanceof Error ? err.message : '上传失败');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUrlUpload = async (url: string) => {
    if (!url.trim()) return;

    try {
      setIsLoading(true);
      setError('');
      const asset = await uploadAsset(project.id, url, 'url');
      setAssets([...assets, asset]);
    } catch (err) {
      setError(err instanceof Error ? err.message : '上传失败');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAsset = async (assetId: string) => {
    try {
      await deleteAsset(project.id, assetId);
      setAssets(assets.filter(a => a.id !== assetId));
    } catch (error) {
      console.error('删除素材失败:', error);
    }
  };

  const handleAudienceUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAudienceFile(file);
    try {
      setIsLoading(true);
      setError('');
      const { preview } = await uploadAudience(project.id, file);
      setAudiencePreview(preview);
      setStep('goal');
      // 自动获取AI推荐
      loadRecommendations();
    } catch (err) {
      setError(err instanceof Error ? err.message : '导入失败');
    } finally {
      setIsLoading(false);
    }
  };

  const loadRecommendations = async () => {
    try {
      const data = await getAIGoalRecommendations(project.id);
      setRecommendations(data);
    } catch (error) {
      console.error('获取AI推荐失败:', error);
    }
  };

  const handleNext = () => {
    if (step === 'assets') {
      if (assets.length === 0) {
        setError('請至少上傳一個素材');
        return;
      }
      setStep('audience');
    } else if (step === 'audience') {
      if (!audienceFile) {
        setError('請先匯入客戶名單');
        return;
      }
      setStep('goal');
      loadRecommendations();
    } else if (step === 'goal') {
      if (!selectedGoal && !customGoal.trim()) {
        setError('請選擇或輸入行銷目的');
        return;
      }
      setStep('settings');
    } else if (step === 'settings') {
      const config: GenerationConfig = {
        projectId: project.id,
        language,
        duration,
        goal: selectedGoal || customGoal,
      };
      onConfigComplete(config);
    }
  };

  const renderAssetsStep = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-white mb-4">上傳素材（知識庫）</h3>
      <p className="text-gray-400 mb-6">上傳產品資料、投資報告等文件，或輸入網頁連結</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
          <label className="block mb-4">
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-600 rounded-lg hover:border-indigo-500 cursor-pointer transition-colors">
              <UploadIcon className="w-12 h-12 text-gray-400 mb-4" />
              <span className="text-gray-300 font-semibold">上傳文件</span>
              <span className="text-gray-500 text-sm mt-2">PDF, PPT, Word</span>
            </div>
            <input
              type="file"
              onChange={handleFileUpload}
              accept=".pdf,.ppt,.pptx,.doc,.docx"
              className="hidden"
              disabled={isLoading}
            />
          </label>
        </div>

        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
          <h4 className="text-white font-semibold mb-4">輸入網頁連結</h4>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.querySelector('input') as HTMLInputElement;
              if (input.value) {
                handleUrlUpload(input.value);
                input.value = '';
              }
            }}
            className="flex gap-2"
          >
            <input
              type="url"
              placeholder="https://example.com"
              className="flex-1 px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              添加
            </button>
          </form>
        </div>
      </div>

      {assets.length > 0 && (
        <div className="mt-6">
          <h4 className="text-white font-semibold mb-3">已上傳素材</h4>
          <div className="space-y-2">
            {assets.map(asset => (
              <div
                key={asset.id}
                className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-700"
              >
                <div className="flex items-center gap-3">
                  <CheckIcon className="w-5 h-5 text-green-400" />
                  <span className="text-white">{asset.name}</span>
                  <span className="text-gray-500 text-sm">({asset.type})</span>
                </div>
                <button
                  onClick={() => handleDeleteAsset(asset.id)}
                  className="p-1 hover:bg-red-600/30 rounded transition-colors"
                >
                  <XIcon className="w-5 h-5 text-red-400" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderAudienceStep = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-white mb-4">匯入客戶名單</h3>
      <p className="text-gray-400 mb-6">上傳 Excel 或 CSV 檔案，包含客戶資料</p>

      <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700">
        <label className="block">
          <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-600 rounded-lg hover:border-indigo-500 cursor-pointer transition-colors">
            <UsersIcon className="w-16 h-16 text-gray-400 mb-4" />
            <span className="text-gray-300 font-semibold text-lg">上傳名單檔案</span>
            <span className="text-gray-500 text-sm mt-2">支援 .xlsx, .csv</span>
          </div>
          <input
            type="file"
            onChange={handleAudienceUpload}
            accept=".xlsx,.csv"
            className="hidden"
            disabled={isLoading}
          />
        </label>
      </div>

      {audiencePreview.length > 0 && (
        <div className="mt-6">
          <h4 className="text-white font-semibold mb-3">預覽（前 5 筆）</h4>
          <div className="overflow-x-auto">
            <table className="w-full bg-gray-800/50 rounded-lg border border-gray-700">
              <thead>
                <tr className="border-b border-gray-700">
                  {Object.keys(audiencePreview[0] || {}).map(key => (
                    <th key={key} className="px-4 py-2 text-left text-gray-300 text-sm">{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {audiencePreview.slice(0, 5).map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-700/50">
                    {Object.values(row).map((val: any, i) => (
                      <td key={i} className="px-4 py-2 text-gray-400 text-sm">{String(val)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  const renderGoalStep = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-white mb-4">設定行銷目的</h3>
      <p className="text-gray-400 mb-6">選擇 AI 推薦或手動輸入</p>

      {recommendations.length > 0 && (
        <div className="mb-6">
          <h4 className="text-white font-semibold mb-4">AI 推薦</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map(rec => (
              <div
                key={rec.id}
                onClick={() => {
                  setSelectedGoal(rec.prompt);
                  setCustomGoal('');
                }}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedGoal === rec.prompt
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                }`}
              >
                <h5 className="text-white font-semibold mb-2">{rec.title}</h5>
                <p className="text-gray-400 text-sm">{rec.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h4 className="text-white font-semibold mb-4">手動輸入</h4>
        <textarea
          value={customGoal}
          onChange={(e) => {
            setCustomGoal(e.target.value);
            setSelectedGoal('');
          }}
          placeholder="例如：針對高資產客戶的節稅建議"
          className="w-full h-32 px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white resize-none"
        />
      </div>
    </div>
  );

  const renderSettingsStep = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-white mb-4">生成配置</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">目標語言</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white"
          >
            {SUPPORTED_LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">時長（分鐘）</label>
          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white"
          >
            {DURATION_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <p className="text-gray-500 text-sm mt-2">
            預估字數：約 {duration * (SUPPORTED_LANGUAGES.find(l => l.code === language)?.wordsPerMinute || 130)} 字
          </p>
        </div>
      </div>
    </div>
  );

  const steps = [
    { key: 'assets', label: '素材', icon: UploadIcon },
    { key: 'audience', label: '名單', icon: UsersIcon },
    { key: 'goal', label: '目的', icon: SparklesIcon },
    { key: 'settings', label: '設定', icon: SettingsIcon },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ← 返回
        </button>
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
          {project.name}
        </h2>
      </div>

      <div className="flex justify-center mb-8">
        <div className="flex gap-2 bg-gray-800/50 p-2 rounded-lg border border-gray-700">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isActive = step === s.key;
            const isCompleted = steps.findIndex(st => st.key === step) > idx;
            return (
              <button
                key={s.key}
                onClick={() => setStep(s.key as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : isCompleted
                    ? 'bg-green-600/30 text-green-300'
                    : 'text-gray-400 hover:bg-gray-700/50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
        {step === 'assets' && renderAssetsStep()}
        {step === 'audience' && renderAudienceStep()}
        {step === 'goal' && renderGoalStep()}
        {step === 'settings' && renderSettingsStep()}

        {error && (
          <div className="mt-6 p-3 bg-red-900/30 border border-red-700 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        <div className="flex justify-between mt-8">
          <button
            onClick={onBack}
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleNext}
            disabled={isLoading}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isLoading && <LoadingSpinner className="w-4 h-4" />}
            {step === 'settings' ? '完成配置' : '下一步'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectConfig;
