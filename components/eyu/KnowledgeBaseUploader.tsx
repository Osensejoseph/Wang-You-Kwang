import React, { useState } from 'react';
import { knowledgeBaseApi } from '../../services/eyuApiService';
import type { KnowledgeBaseItem } from '../../types-eyu';
import { FILE_TYPES } from '../../constants-eyu';
import { UploadIcon, TrashIcon, LoadingSpinner, CheckIcon, XIcon, LinkIcon, FileIcon } from '../icons';

interface KnowledgeBaseUploaderProps {
  projectId: string;
  items: KnowledgeBaseItem[];
  onItemsUpdated: (items: KnowledgeBaseItem[]) => void;
}

const KnowledgeBaseUploader: React.FC<KnowledgeBaseUploaderProps> = ({
  projectId,
  items,
  onItemsUpdated,
}) => {
  const [isUrlMode, setIsUrlMode] = useState(false);
  const [url, setUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setError(null);

    try {
      const uploadPromises = Array.from(files).map((file) =>
        knowledgeBaseApi.uploadFile(projectId, file)
      );
      const newItems = await Promise.all(uploadPromises);
      onItemsUpdated([...items, ...newItems]);
    } catch (err) {
      setError(err instanceof Error ? err.message : '檔案上傳失敗');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleUrlUpload = async () => {
    if (!url.trim()) return;

    setIsUploading(true);
    setError(null);

    try {
      const newItem = await knowledgeBaseApi.uploadURL(projectId, url);
      onItemsUpdated([...items, newItem]);
      setUrl('');
      setIsUrlMode(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'URL 上傳失敗');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (itemId: string) => {
    if (!confirm('確定要刪除此素材嗎？')) return;

    try {
      await knowledgeBaseApi.delete(projectId, itemId);
      onItemsUpdated(items.filter((item) => item.id !== itemId));
    } catch (err) {
      alert('刪除失敗: ' + (err instanceof Error ? err.message : '未知錯誤'));
    }
  };

  const getStatusIcon = (status: KnowledgeBaseItem['status']) => {
    switch (status) {
      case 'uploading':
      case 'processing':
        return <LoadingSpinner className="w-5 h-5 text-yellow-400" />;
      case 'ready':
        return <CheckIcon className="w-5 h-5 text-green-400" />;
      case 'error':
        return <XIcon className="w-5 h-5 text-red-400" />;
    }
  };

  const getFileIcon = (type: KnowledgeBaseItem['type']) => {
    const icons = {
      pdf: '📄',
      ppt: '📊',
      word: '📝',
      url: '🔗',
    };
    return icons[type] || '📁';
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">上傳產品素材</h3>
        <p className="text-gray-400 text-sm mb-6">
          上傳產品說明、投資報告、包裝設計等相關文件，或提供網址連結
        </p>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setIsUrlMode(false)}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              !isUrlMode
                ? 'bg-cyan-600 text-white'
                : 'bg-gray-700/50 text-gray-400 hover:text-white'
            }`}
          >
            <FileIcon className="w-4 h-4 inline-block mr-2" />
            上傳檔案
          </button>
          <button
            onClick={() => setIsUrlMode(true)}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              isUrlMode
                ? 'bg-cyan-600 text-white'
                : 'bg-gray-700/50 text-gray-400 hover:text-white'
            }`}
          >
            <LinkIcon className="w-4 h-4 inline-block mr-2" />
            輸入網址
          </button>
        </div>

        {!isUrlMode ? (
          <div className="relative">
            <input
              type="file"
              multiple
              accept={`${FILE_TYPES.PDF.accept},${FILE_TYPES.PPT.accept},${FILE_TYPES.WORD.accept}`}
              onChange={handleFileUpload}
              disabled={isUploading}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className={`flex flex-col items-center justify-center border-2 border-dashed border-gray-600 rounded-lg p-8 cursor-pointer hover:border-cyan-500 transition-colors ${
                isUploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <UploadIcon className="w-12 h-12 text-gray-400 mb-4" />
              <p className="text-white font-medium mb-2">
                點擊或拖曳檔案至此上傳
              </p>
              <p className="text-gray-400 text-sm">
                支援 PDF, PPT, Word 格式，單檔最大 50MB
              </p>
            </label>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/product-info"
              disabled={isUploading}
              className="flex-1 px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button
              onClick={handleUrlUpload}
              disabled={isUploading || !url.trim()}
              className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUploading ? '上傳中...' : '上傳'}
            </button>
          </div>
        )}

        {error && (
          <div className="mt-4 bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
            {error}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">
            已上傳素材 ({items.length})
          </h3>

          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-gray-900/50 border border-gray-600 rounded-lg p-4 hover:border-gray-500 transition-colors"
              >
                <div className="text-2xl">{getFileIcon(item.type)}</div>

                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium truncate">{item.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">
                      {new Date(item.uploadedAt).toLocaleString('zh-TW')}
                    </span>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-cyan-400 hover:text-cyan-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        開啟連結
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {getStatusIcon(item.status)}
                  {item.status === 'error' && item.errorMessage && (
                    <span className="text-xs text-red-400 max-w-xs truncate">
                      {item.errorMessage}
                    </span>
                  )}
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group"
                    title="刪除"
                  >
                    <TrashIcon className="w-4 h-4 text-gray-400 group-hover:text-red-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgeBaseUploader;
