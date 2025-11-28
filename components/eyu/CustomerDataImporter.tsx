import React, { useState } from 'react';
import { customerDataApi } from '../../services/eyuApiService';
import type { CustomerRecord, CustomerDataMeta } from '../../types-eyu';
import { FILE_TYPES } from '../../constants-eyu';
import { UploadIcon, CheckIcon, XIcon, TableIcon } from '../icons';

interface CustomerDataImporterProps {
  projectId: string;
  customerData: CustomerRecord[];
  onDataImported: (records: CustomerRecord[], meta: CustomerDataMeta) => void;
}

const CustomerDataImporter: React.FC<CustomerDataImporterProps> = ({
  projectId,
  customerData,
  onDataImported,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewData, setPreviewData] = useState<CustomerRecord[] | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);

    try {
      const result = await customerDataApi.upload(projectId, file);
      
      // Create meta information
      const columns = Object.keys(result.records[0] || {});
      const meta: CustomerDataMeta = {
        totalRecords: result.totalCount,
        columns: columns.map(col => ({
          name: col,
          type: 'string',
          isRequired: col === 'id' || col === 'name',
          sampleValues: result.records.slice(0, 3).map(r => r[col]),
        })),
        uploadedAt: new Date(),
        fileName: file.name,
      };

      onDataImported(result.records, meta);
      setPreviewData(result.records.slice(0, 10)); // Preview first 10 records
    } catch (err) {
      setError(err instanceof Error ? err.message : '檔案上傳失敗');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const getColumnNames = (): string[] => {
    if (customerData.length === 0) return [];
    return Object.keys(customerData[0]);
  };

  const columns = getColumnNames();

  return (
    <div className="space-y-6">
      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">匯入客戶名單</h3>
        <p className="text-gray-400 text-sm mb-6">
          上傳 Excel 或 CSV 檔案，系統會自動識別欄位。必填欄位：唯一識別碼 (id)、姓名 (name)
        </p>

        <div className="relative">
          <input
            type="file"
            accept={FILE_TYPES.EXCEL.accept}
            onChange={handleFileUpload}
            disabled={isUploading}
            className="hidden"
            id="customer-file-upload"
          />
          <label
            htmlFor="customer-file-upload"
            className={`flex flex-col items-center justify-center border-2 border-dashed border-gray-600 rounded-lg p-8 cursor-pointer hover:border-cyan-500 transition-colors ${
              isUploading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <UploadIcon className="w-12 h-12 text-gray-400 mb-4" />
            <p className="text-white font-medium mb-2">
              點擊或拖曳檔案至此上傳
            </p>
            <p className="text-gray-400 text-sm">
              支援 .xlsx, .csv 格式，最多 10,000 筆記錄
            </p>
          </label>
        </div>

        {error && (
          <div className="mt-4 bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
            {error}
          </div>
        )}
      </div>

      {customerData.length > 0 && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">
              已匯入名單 ({customerData.length} 筆)
            </h3>
            <CheckIcon className="w-6 h-6 text-green-400" />
          </div>

          <div className="bg-gray-900/50 border border-gray-600 rounded-lg p-4 mb-4">
            <h4 className="text-sm font-medium text-gray-300 mb-2">欄位資訊</h4>
            <div className="flex flex-wrap gap-2">
              {columns.map((col) => (
                <span
                  key={col}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    col === 'id' || col === 'name'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                      : 'bg-gray-700/50 text-gray-300 border border-gray-600'
                  }`}
                >
                  {col}
                  {(col === 'id' || col === 'name') && ' *'}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-900/50 border-b border-gray-600">
                <tr>
                  <th className="px-4 py-3 text-gray-300 font-medium">#</th>
                  {columns.slice(0, 6).map((col) => (
                    <th key={col} className="px-4 py-3 text-gray-300 font-medium">
                      {col}
                    </th>
                  ))}
                  {columns.length > 6 && (
                    <th className="px-4 py-3 text-gray-300 font-medium">...</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {(previewData || customerData.slice(0, 10)).map((record, index) => (
                  <tr
                    key={record.id}
                    className="border-b border-gray-700 hover:bg-gray-900/30"
                  >
                    <td className="px-4 py-3 text-gray-400">{index + 1}</td>
                    {columns.slice(0, 6).map((col) => (
                      <td key={col} className="px-4 py-3 text-gray-200">
                        {String(record[col] || '-').substring(0, 30)}
                      </td>
                    ))}
                    {columns.length > 6 && (
                      <td className="px-4 py-3 text-gray-400">
                        +{columns.length - 6} 欄
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {customerData.length > 10 && (
            <p className="text-xs text-gray-400 mt-4 text-center">
              顯示前 10 筆，共 {customerData.length} 筆記錄
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomerDataImporter;
