import React, { useState, useEffect } from 'react';
import { generationApi } from '../../services/eyuApiService';
import type {
  GenerationResult,
  PaginationState,
  GenerationProgress,
  Project,
} from '../../types-eyu';
import { EYU_CONSTANTS } from '../../constants-eyu';
import { LoadingSpinner, EditIcon, RefreshIcon, CheckIcon, XCircleIcon } from '../icons';

interface WorkspaceGridProps {
  project: Project;
  onExport: () => void;
}

const WorkspaceGrid: React.FC<WorkspaceGridProps> = ({ project, onExport }) => {
  const [results, setResults] = useState<GenerationResult[]>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    pageSize: EYU_CONSTANTS.PAGE_SIZE,
    totalPages: 0,
    totalRecords: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState<GenerationProgress | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedContent, setEditedContent] = useState('');

  useEffect(() => {
    loadResults(1);
  }, [project.id]);

  const loadResults = async (page: number) => {
    setIsLoading(true);
    try {
      const data = await generationApi.getResults(project.id, page, EYU_CONSTANTS.PAGE_SIZE);
      setResults(data.results);
      setPagination({
        currentPage: data.currentPage,
        pageSize: EYU_CONSTANTS.PAGE_SIZE,
        totalPages: data.totalPages,
        totalRecords: data.totalCount,
      });
    } catch (err) {
      console.error('Failed to load results:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGeneratePage = async () => {
    setIsGenerating(true);
    try {
      const { taskId } = await generationApi.generate(project.id, {
        projectId: project.id,
        pageStart: pagination.currentPage,
        pageEnd: pagination.currentPage,
        mode: 'single-page',
      });

      // Poll for progress
      const pollProgress = setInterval(async () => {
        const progressData = await generationApi.getProgress(project.id, taskId);
        setProgress(progressData);

        if (progressData.percentage >= 100) {
          clearInterval(pollProgress);
          setIsGenerating(false);
          loadResults(pagination.currentPage);
        }
      }, 2000);
    } catch (err) {
      alert('生成失敗: ' + (err instanceof Error ? err.message : '未知錯誤'));
      setIsGenerating(false);
    }
  };

  const handleGenerateAll = async () => {
    if (!confirm(`確定要生成全部 ${pagination.totalRecords} 筆資料嗎？這可能需要較長時間。`)) {
      return;
    }

    setIsGenerating(true);
    try {
      const { taskId } = await generationApi.generate(project.id, {
        projectId: project.id,
        pageStart: 1,
        pageEnd: pagination.totalPages,
        mode: 'all',
      });

      const pollProgress = setInterval(async () => {
        const progressData = await generationApi.getProgress(project.id, taskId);
        setProgress(progressData);

        if (progressData.percentage >= 100) {
          clearInterval(pollProgress);
          setIsGenerating(false);
          loadResults(pagination.currentPage);
        }
      }, 2000);
    } catch (err) {
      alert('生成失敗: ' + (err instanceof Error ? err.message : '未知錯誤'));
      setIsGenerating(false);
    }
  };

  const handleRegenerateSingle = async (customerId: string) => {
    try {
      const updatedResult = await generationApi.regenerateSingle(project.id, customerId);
      setResults(results.map((r) => (r.customerId === customerId ? updatedResult : r)));
    } catch (err) {
      alert('重新生成失敗: ' + (err instanceof Error ? err.message : '未知錯誤'));
    }
  };

  const handleEdit = (result: GenerationResult) => {
    setEditingId(result.id);
    setEditedContent(result.editedContent || result.generatedContent);
  };

  const handleSaveEdit = async (resultId: string) => {
    try {
      await generationApi.updateResult(project.id, resultId, editedContent);
      setResults(
        results.map((r) => (r.id === resultId ? { ...r, editedContent } : r))
      );
      setEditingId(null);
    } catch (err) {
      alert('儲存失敗: ' + (err instanceof Error ? err.message : '未知錯誤'));
    }
  };

  const getStatusIcon = (status: GenerationResult['status']) => {
    switch (status) {
      case 'generating':
      case 'pending':
        return <LoadingSpinner className="w-5 h-5 text-yellow-400" />;
      case 'success':
        return <CheckIcon className="w-5 h-5 text-green-400" />;
      case 'error':
        return <XCircleIcon className="w-5 h-5 text-red-400" />;
    }
  };

  const getCustomerSummary = (customerData: any): string => {
    const keys = Object.keys(customerData).filter(k => k !== 'id');
    const summary = keys.slice(0, 3).map(k => `${k}: ${customerData[k]}`).join(', ');
    return summary || '-';
  };

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">{project.name}</h2>
          <p className="text-gray-400 text-sm">
            共 {pagination.totalRecords} 筆名單 | 當前第 {pagination.currentPage} 頁，共 {pagination.totalPages} 頁
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleGeneratePage}
            disabled={isGenerating}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            生成本頁 (10筆)
          </button>
          <button
            onClick={handleGenerateAll}
            disabled={isGenerating}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            全部生成
          </button>
          <button
            onClick={onExport}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
          >
            匯出 Excel
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      {isGenerating && progress && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-medium">生成進度</span>
            <span className="text-cyan-400 font-bold">{progress.percentage.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all duration-500"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2 text-sm text-gray-400">
            <span>
              已完成: {progress.completed} / {progress.total}
            </span>
            {progress.failed > 0 && <span className="text-red-400">失敗: {progress.failed}</span>}
          </div>
        </div>
      )}

      {/* Grid Table */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-lg overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner className="w-8 h-8 text-cyan-400" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-900/50 border-b border-gray-700">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-300 w-12">#</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-300 w-32">姓名</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">特徵標籤</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-300 w-20">狀態</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">生成內容</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-300 w-32">操作</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, index) => (
                  <tr key={result.id} className="border-b border-gray-700 hover:bg-gray-900/30">
                    <td className="px-4 py-4 text-gray-400 text-sm">
                      {(pagination.currentPage - 1) * pagination.pageSize + index + 1}
                    </td>
                    <td className="px-4 py-4 text-white text-sm font-medium">
                      {result.customerData.name || result.customerData.id}
                    </td>
                    <td className="px-4 py-4 text-gray-300 text-xs">
                      {getCustomerSummary(result.customerData)}
                    </td>
                    <td className="px-4 py-4">{getStatusIcon(result.status)}</td>
                    <td className="px-4 py-4">
                      {editingId === result.id ? (
                        <textarea
                          value={editedContent}
                          onChange={(e) => setEditedContent(e.target.value)}
                          rows={4}
                          className="w-full px-3 py-2 bg-gray-900/50 border border-gray-600 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      ) : (
                        <div className="text-gray-200 text-sm max-h-24 overflow-y-auto">
                          {result.editedContent || result.generatedContent || (
                            <span className="text-gray-500 italic">尚未生成</span>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        {editingId === result.id ? (
                          <>
                            <button
                              onClick={() => handleSaveEdit(result.id)}
                              className="p-2 bg-green-600 hover:bg-green-700 rounded transition-colors"
                              title="儲存"
                            >
                              <CheckIcon className="w-4 h-4 text-white" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="p-2 bg-gray-600 hover:bg-gray-700 rounded transition-colors"
                              title="取消"
                            >
                              <XCircleIcon className="w-4 h-4 text-white" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEdit(result)}
                              disabled={!result.generatedContent}
                              className="p-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors disabled:opacity-50"
                              title="編輯"
                            >
                              <EditIcon className="w-4 h-4 text-white" />
                            </button>
                            <button
                              onClick={() => handleRegenerateSingle(result.customerId)}
                              disabled={result.status === 'generating'}
                              className="p-2 bg-purple-600 hover:bg-purple-700 rounded transition-colors disabled:opacity-50"
                              title="重新生成"
                            >
                              <RefreshIcon className="w-4 h-4 text-white" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between bg-gray-800/50 border border-gray-700 rounded-lg p-4">
        <button
          onClick={() => loadResults(pagination.currentPage - 1)}
          disabled={pagination.currentPage <= 1}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          上一頁
        </button>

        <span className="text-gray-300">
          第 {pagination.currentPage} / {pagination.totalPages} 頁
        </span>

        <button
          onClick={() => loadResults(pagination.currentPage + 1)}
          disabled={pagination.currentPage >= pagination.totalPages}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          下一頁
        </button>
      </div>
    </div>
  );
};

export default WorkspaceGrid;
