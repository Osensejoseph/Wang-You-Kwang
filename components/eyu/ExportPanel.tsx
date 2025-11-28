import React from 'react';
import { exportApi } from '../../services/eyuApiService';
import type { ExportOptions } from '../../types-eyu';
import { DownloadIcon, CheckIcon } from '../icons';

interface ExportPanelProps {
  projectId: string;
}

const ExportPanel: React.FC<ExportPanelProps> = ({ projectId }) => {
  const [options, setOptions] = React.useState<ExportOptions>({
    format: 'excel',
    includeOriginalData: true,
    includeEditedContent: true,
  });
  const [isExporting, setIsExporting] = React.useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportApi.downloadExcel(projectId, options);
    } catch (err) {
      alert('匯出失敗: ' + (err instanceof Error ? err.message : '未知錯誤'));
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-4">匯出設定</h3>

      <div className="space-y-4 mb-6">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={options.includeOriginalData}
            onChange={(e) =>
              setOptions({ ...options, includeOriginalData: e.target.checked })
            }
            className="w-5 h-5 rounded border-gray-600 text-cyan-600 focus:ring-cyan-500"
          />
          <span className="text-gray-300">包含原始客戶資料</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={options.includeEditedContent}
            onChange={(e) =>
              setOptions({ ...options, includeEditedContent: e.target.checked })
            }
            className="w-5 h-5 rounded border-gray-600 text-cyan-600 focus:ring-cyan-500"
          />
          <span className="text-gray-300">優先使用編輯後的內容</span>
        </label>
      </div>

      <button
        onClick={handleExport}
        disabled={isExporting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isExporting ? (
          <>載入中...</>
        ) : (
          <>
            <DownloadIcon className="w-5 h-5" />
            下載 Excel 檔案
          </>
        )}
      </button>
    </div>
  );
};

export default ExportPanel;
