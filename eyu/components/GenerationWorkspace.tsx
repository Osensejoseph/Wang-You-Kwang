import React, { useState, useEffect } from 'react';
import { LoadingSpinner, EditIcon, RefreshIcon, ExportIcon, CheckIcon, XIcon } from './icons';
import { getGenerationResults, updateGeneratedContent, generateContent, exportToExcel } from '../services/apiService';
import { ITEMS_PER_PAGE } from '../constants';
import type { Project, AudienceMember, GenerationConfig } from '../types';

interface GenerationWorkspaceProps {
  project: Project;
  config: GenerationConfig;
  onBack: () => void;
}

const GenerationWorkspace: React.FC<GenerationWorkspaceProps> = ({ project, config, onBack }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [audience, setAudience] = useState<AudienceMember[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [selectedPages, setSelectedPages] = useState<{ start: number; end: number } | null>(null);

  useEffect(() => {
    loadResults();
    // 定期刷新进度
    const interval = setInterval(loadResults, 5000);
    return () => clearInterval(interval);
  }, [project.id, currentPage]);

  const loadResults = async () => {
    try {
      setIsLoading(true);
      const result = await getGenerationResults(project.id, currentPage, ITEMS_PER_PAGE);
      setAudience(result.data);
      setTotal(result.total);
      setTotalPages(result.totalPages);
      if (result.progress !== undefined) {
        setProgress(result.progress);
      }
    } catch (error) {
      console.error('加载结果失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGeneratePage = async () => {
    try {
      setIsGenerating(true);
      await generateContent({
        projectId: project.id,
        mode: 'page',
        offset: (currentPage - 1) * ITEMS_PER_PAGE,
        limit: ITEMS_PER_PAGE,
      });
      // 等待一下再刷新
      setTimeout(loadResults, 2000);
    } catch (error) {
      console.error('生成失败:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateBatch = async () => {
    if (!selectedPages) {
      alert('請選擇頁面範圍');
      return;
    }

    try {
      setIsGenerating(true);
      await generateContent({
        projectId: project.id,
        mode: 'batch',
        pageStart: selectedPages.start,
        pageEnd: selectedPages.end,
      });
      setTimeout(loadResults, 2000);
    } catch (error) {
      console.error('批量生成失败:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateAll = async () => {
    if (!confirm(`確定要生成全部 ${total} 筆名單嗎？這可能需要較長時間。`)) return;

    try {
      setIsGenerating(true);
      await generateContent({
        projectId: project.id,
        mode: 'all',
      });
      setTimeout(loadResults, 2000);
    } catch (error) {
      console.error('全部生成失败:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEdit = (member: AudienceMember) => {
    setEditingId(member.id);
    setEditContent(member.generatedContent || '');
  };

  const handleSaveEdit = async (id: string) => {
    try {
      await updateGeneratedContent(project.id, id, editContent);
      setAudience(audience.map(a => a.id === id ? { ...a, generatedContent: editContent } : a));
      setEditingId(null);
    } catch (error) {
      console.error('保存失败:', error);
    }
  };

  const handleExport = async () => {
    try {
      const blob = await exportToExcel(project.id);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project.name}_export.xlsx`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('导出失败:', error);
      alert('导出失败，请稍后重试');
    }
  };

  const getStatusBadge = (status: string, error?: string) => {
    if (status === 'completed') {
      return <span className="px-2 py-1 bg-green-600/30 text-green-300 rounded text-xs">已完成</span>;
    } else if (status === 'generating') {
      return <span className="px-2 py-1 bg-yellow-600/30 text-yellow-300 rounded text-xs">生成中</span>;
    } else if (status === 'error') {
      return (
        <span className="px-2 py-1 bg-red-600/30 text-red-300 rounded text-xs" title={error}>
          錯誤
        </span>
      );
    }
    return <span className="px-2 py-1 bg-gray-600/30 text-gray-300 rounded text-xs">待生成</span>;
  };

  const renderTags = (tags?: Record<string, any>) => {
    if (!tags || Object.keys(tags).length === 0) return <span className="text-gray-500">無</span>;
    return (
      <div className="flex flex-wrap gap-1">
        {Object.entries(tags).slice(0, 3).map(([key, value]) => (
          <span key={key} className="px-2 py-1 bg-gray-700 rounded text-xs text-gray-300">
            {key}: {String(value)}
          </span>
        ))}
        {Object.keys(tags).length > 3 && (
          <span className="text-gray-500 text-xs">+{Object.keys(tags).length - 3}</span>
        )}
      </div>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ← 返回
          </button>
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
            {project.name} - 生成工作台
          </h2>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
        >
          <ExportIcon className="w-5 h-5" />
          匯出 Excel
        </button>
      </div>

      {/* 配置信息 */}
      <div className="bg-gray-800/50 p-4 rounded-lg mb-6 border border-gray-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-400">目標語言：</span>
            <span className="text-white">{config.language}</span>
          </div>
          <div>
            <span className="text-gray-400">時長：</span>
            <span className="text-white">{config.duration} 分鐘</span>
          </div>
          <div>
            <span className="text-gray-400">總名單數：</span>
            <span className="text-white">{total}</span>
          </div>
          <div>
            <span className="text-gray-400">生成進度：</span>
            <span className="text-white">{progress}%</span>
          </div>
        </div>
        {progress > 0 && progress < 100 && (
          <div className="mt-4">
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 批量操作 */}
      <div className="bg-gray-800/50 p-4 rounded-lg mb-6 border border-gray-700">
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={handleGeneratePage}
            disabled={isGenerating}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isGenerating && <LoadingSpinner className="w-4 h-4" />}
            生成本頁
          </button>
          <div className="flex items-center gap-2">
            <span className="text-gray-300 text-sm">批量生成：</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              placeholder="起始頁"
              className="w-20 px-2 py-1 bg-gray-900 border border-gray-600 rounded text-white text-sm"
              onChange={(e) => {
                const start = parseInt(e.target.value);
                if (start) {
                  setSelectedPages({ start, end: start });
                }
              }}
            />
            <span className="text-gray-400">-</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              placeholder="結束頁"
              className="w-20 px-2 py-1 bg-gray-900 border border-gray-600 rounded text-white text-sm"
              onChange={(e) => {
                const end = parseInt(e.target.value);
                if (end && selectedPages) {
                  setSelectedPages({ ...selectedPages, end });
                }
              }}
            />
            <button
              onClick={handleGenerateBatch}
              disabled={isGenerating || !selectedPages}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              生成
            </button>
          </div>
          <button
            onClick={handleGenerateAll}
            disabled={isGenerating}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isGenerating && <LoadingSpinner className="w-4 h-4" />}
            全部生成
          </button>
        </div>
      </div>

      {/* 表格 */}
      <div className="bg-gray-800/50 rounded-lg border border-gray-700 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner className="w-8 h-8" />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-900/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-gray-300 font-semibold">姓名</th>
                    <th className="px-4 py-3 text-left text-gray-300 font-semibold">特徵標籤</th>
                    <th className="px-4 py-3 text-left text-gray-300 font-semibold">狀態</th>
                    <th className="px-4 py-3 text-left text-gray-300 font-semibold">生成的文案</th>
                    <th className="px-4 py-3 text-left text-gray-300 font-semibold">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {audience.map(member => (
                    <tr key={member.id} className="border-t border-gray-700/50 hover:bg-gray-800/30">
                      <td className="px-4 py-3 text-white">{member.name}</td>
                      <td className="px-4 py-3">{renderTags(member.tags)}</td>
                      <td className="px-4 py-3">{getStatusBadge(member.generationStatus, member.errorMessage)}</td>
                      <td className="px-4 py-3">
                        {editingId === member.id ? (
                          <div className="space-y-2">
                            <textarea
                              value={editContent}
                              onChange={(e) => setEditContent(e.target.value)}
                              className="w-full h-24 px-2 py-1 bg-gray-900 border border-gray-600 rounded text-white text-sm resize-none"
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleSaveEdit(member.id)}
                                className="px-2 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-xs"
                              >
                                保存
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="px-2 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded text-xs"
                              >
                                取消
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="max-w-md">
                            {member.generatedContent ? (
                              <p className="text-gray-300 text-sm line-clamp-3">{member.generatedContent}</p>
                            ) : (
                              <span className="text-gray-500 text-sm">尚未生成</span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          {member.generatedContent && editingId !== member.id && (
                            <button
                              onClick={() => handleEdit(member)}
                              className="p-1 hover:bg-indigo-600/30 rounded transition-colors"
                              title="編輯"
                            >
                              <EditIcon className="w-4 h-4 text-indigo-400" />
                            </button>
                          )}
                          {member.generationStatus === 'error' && (
                            <button
                              onClick={handleGeneratePage}
                              className="p-1 hover:bg-yellow-600/30 rounded transition-colors"
                              title="重新生成"
                            >
                              <RefreshIcon className="w-4 h-4 text-yellow-400" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 分页 */}
            <div className="flex items-center justify-between p-4 border-t border-gray-700">
              <div className="text-gray-400 text-sm">
                顯示第 {(currentPage - 1) * ITEMS_PER_PAGE + 1} - {Math.min(currentPage * ITEMS_PER_PAGE, total)} 筆，共 {total} 筆
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  上一頁
                </button>
                <span className="px-4 py-1 text-gray-300">
                  第 {currentPage} / {totalPages} 頁
                </span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  下一頁
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GenerationWorkspace;
