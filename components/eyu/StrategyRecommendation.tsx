import React, { useState, useEffect } from 'react';
import { strategyApi } from '../../services/eyuApiService';
import { LightBulbIcon, LoadingSpinner, CheckIcon } from '../icons';

interface StrategyRecommendationProps {
  projectId: string;
  currentGoal?: string;
  onGoalSelected: (goal: string) => void;
}

const StrategyRecommendation: React.FC<StrategyRecommendationProps> = ({
  projectId,
  currentGoal,
  onGoalSelected,
}) => {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [customGoal, setCustomGoal] = useState(currentGoal || '');
  const [selectedGoal, setSelectedGoal] = useState(currentGoal || '');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadRecommendations();
  }, [projectId]);

  const loadRecommendations = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await strategyApi.getRecommendations(projectId);
      setRecommendations(data.recommendations);
    } catch (err) {
      setError(err instanceof Error ? err.message : '載入推薦失敗');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectGoal = (goal: string) => {
    setSelectedGoal(goal);
    setCustomGoal('');
  };

  const handleConfirm = async () => {
    const finalGoal = customGoal || selectedGoal;
    if (!finalGoal.trim()) return;

    try {
      await strategyApi.setGoal(projectId, finalGoal);
      onGoalSelected(finalGoal);
    } catch (err) {
      alert('設定目標失敗: ' + (err instanceof Error ? err.message : '未知錯誤'));
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <LightBulbIcon className="w-8 h-8 text-yellow-400" />
          <h3 className="text-xl font-bold text-white">AI 推薦行銷策略</h3>
        </div>
        <p className="text-gray-400 text-sm mb-6">
          基於您上傳的素材和客戶資料，AI 為您推薦以下行銷目標
        </p>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner className="w-8 h-8 text-cyan-400" />
            <span className="ml-3 text-gray-400">AI 分析中...</span>
          </div>
        ) : error ? (
          <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400">
            {error}
            <button
              onClick={loadRecommendations}
              className="ml-4 text-cyan-400 hover:text-cyan-300 underline"
            >
              重試
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {recommendations.map((recommendation, index) => (
              <button
                key={index}
                onClick={() => handleSelectGoal(recommendation)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedGoal === recommendation && !customGoal
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-gray-600 bg-gray-900/30 hover:border-gray-500'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 ${
                      selectedGoal === recommendation && !customGoal
                        ? 'border-cyan-500 bg-cyan-500'
                        : 'border-gray-500'
                    }`}
                  >
                    {selectedGoal === recommendation && !customGoal && (
                      <CheckIcon className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium mb-1">
                      推薦策略 {index + 1}
                    </p>
                    <p className="text-gray-300 text-sm">{recommendation}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">自訂行銷目標</h3>
        <p className="text-gray-400 text-sm mb-4">
          或者，您也可以自行定義行銷目標和策略
        </p>

        <textarea
          value={customGoal}
          onChange={(e) => {
            setCustomGoal(e.target.value);
            setSelectedGoal('');
          }}
          rows={4}
          placeholder="例如：針對高資產客戶推薦節稅建議和投資組合優化方案..."
          className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
        />
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleConfirm}
          disabled={!customGoal.trim() && !selectedGoal}
          className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          確認並繼續
        </button>
      </div>
    </div>
  );
};

export default StrategyRecommendation;
