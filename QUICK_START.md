# EYU 千人千面引擎 - 快速開始指南

## 📦 專案結構

```
/workspace
├── App.tsx                           # 主應用（整合 OVIDEO + EYU）
├── types-eyu.ts                      # EYU 類型定義
├── constants-eyu.ts                  # EYU 常數配置
├── package.json                      # 依賴管理
├── tsconfig.json                     # TypeScript 配置
├── vite.config.ts                    # Vite 配置
├── index.html                        # HTML 入口
├── index.tsx                         # React 入口
│
├── components/
│   ├── eyu/                          # 【EYU 組件】
│   │   ├── EYUApp.tsx               # ✨ EYU 主應用
│   │   ├── AuthForm.tsx             # 🔐 認證表單
│   │   ├── ProjectDashboard.tsx     # 📊 專案儀表板
│   │   ├── CreateProjectModal.tsx   # ➕ 建立專案彈窗
│   │   ├── KnowledgeBaseUploader.tsx # 📚 知識庫上傳
│   │   ├── CustomerDataImporter.tsx  # 👥 客戶數據匯入
│   │   ├── StrategyRecommendation.tsx # 💡 AI 策略推薦
│   │   ├── GenerationConfigPanel.tsx # ⚙️ 生成配置
│   │   ├── WorkspaceGrid.tsx        # 🎨 工作台
│   │   └── ExportPanel.tsx          # 📥 匯出面板
│   │
│   ├── icons.tsx                     # 圖標組件
│   ├── SceneCard.tsx                 # OVIDEO 場景卡片
│   ├── StatusBar.tsx                 # OVIDEO 狀態欄
│   ├── StoryboardEditor.tsx          # OVIDEO 分鏡編輯器
│   ├── StoryInput.tsx                # OVIDEO 故事輸入
│   └── SynopsisViewer.tsx            # OVIDEO 大綱查看器
│
├── services/
│   ├── eyuApiService.ts             # 🔌 EYU API 服務
│   └── geminiService.ts             # 🤖 Gemini AI 服務
│
└── README-EYU.md                     # 📖 EYU 文檔
    IMPLEMENTATION_SUMMARY.md         # ✅ 實作總結
    QUICK_START.md                    # 🚀 本檔案
```

---

## 🚀 快速啟動

### 1. 安裝依賴
```bash
npm install
```

### 2. 設定環境變數
建立 `.env` 檔案：
```env
# EYU API 端點（根據你的後端服務調整）
VITE_EYU_API_URL=http://localhost:3000/api

# Google Gemini API（用於 OVIDEO）
VITE_GEMINI_API_KEY=your_api_key_here
```

### 3. 啟動開發服務器
```bash
npm run dev
```

應用會在 `http://localhost:5173` 啟動。

### 4. 構建生產版本
```bash
npm run build
```

構建產物會在 `dist/` 目錄。

---

## 🎯 使用流程

### 步驟 1: 登入/註冊
- 打開應用後會看到登入表單
- 可以切換到「註冊」標籤建立新帳號
- 輸入：電子郵件、密碼、公司名稱

### 步驟 2: 專案儀表板
- 登入後進入專案列表
- 點擊「建立新專案」開始
- 或點擊現有專案繼續編輯

### 步驟 3: 建立知識庫
- **上傳檔案**: PDF、PPT、Word 產品資料
- **輸入網址**: 產品網站連結
- 系統會自動解析並向量化

### 步驟 4: 匯入客戶名單
- 上傳 Excel 或 CSV 檔案
- 必填欄位：`id`（唯一識別碼）、`name`（姓名）
- 其他欄位會自動識別（年齡、性別、興趣等）

### 步驟 5: 設定行銷策略
- **AI 推薦**: 系統分析後推薦 3-5 個策略
- **自訂策略**: 手動輸入行銷目標

### 步驟 6: 配置生成參數
- **選擇語言**: 20+ 種語言（繁中、英文、日文等）
- **選擇時長**: 1-10 分鐘
- **字數自動計算**: 根據語言和時長
- **自訂提示詞**（選填）

### 步驟 7: 工作台生成
- **查看名單**: 分頁顯示，每頁 10 筆
- **生成本頁**: 生成當前頁面的內容
- **全部生成**: 批量生成所有名單
- **查看進度**: 即時進度條
- **編輯內容**: 點擊編輯按鈕修改
- **重新生成**: 針對單筆重新生成

### 步驟 8: 匯出結果
- 點擊「匯出 Excel」
- 選擇匯出選項
- 下載 Excel 檔案

---

## 🎨 UI 特色

### 設計風格
- 🌙 **深色主題**: 專業且護眼
- 🎨 **漸變色**: Cyan 到 Blue 的漸變
- ✨ **動畫效果**: 流暢的過渡
- 📱 **響應式**: 完美支援手機、平板、桌面

### 視覺元素
- 卡片式佈局
- 清晰的層次結構
- 圖標輔助理解
- 狀態顏色編碼
  - 🟢 綠色 = 成功
  - 🟡 黃色 = 處理中
  - 🔴 紅色 = 錯誤
  - 🔵 藍色 = 主要操作

---

## 💻 開發指南

### 添加新組件
```bash
# 在 components/eyu/ 目錄下建立新組件
touch components/eyu/YourNewComponent.tsx
```

組件模板：
```tsx
import React from 'react';

interface YourNewComponentProps {
  // 定義 props
}

const YourNewComponent: React.FC<YourNewComponentProps> = (props) => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
      {/* 你的組件內容 */}
    </div>
  );
};

export default YourNewComponent;
```

### 添加新的 API 端點
在 `services/eyuApiService.ts` 中添加：
```typescript
export const yourApi = {
  yourMethod: async (params: any) => {
    return apiCall<YourReturnType>('/your-endpoint', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  },
};
```

### 添加新類型
在 `types-eyu.ts` 中添加：
```typescript
export interface YourNewType {
  id: string;
  // 其他欄位
}
```

---

## 🔧 常見問題

### Q: API 請求失敗怎麼辦？
**A**: 
1. 檢查 `.env` 檔案中的 `VITE_EYU_API_URL` 是否正確
2. 確認後端服務是否已啟動
3. 檢查 Network 面板查看實際請求

### Q: 如何切換回 OVIDEO 模式？
**A**: 在 `App.tsx` 中修改：
```typescript
const [appMode, setAppMode] = useState<AppMode>('ovideo'); // 改為 'ovideo'
```

### Q: 如何修改每頁顯示的筆數？
**A**: 在 `constants-eyu.ts` 中修改：
```typescript
export const EYU_CONSTANTS = {
  PAGE_SIZE: 20, // 改為 20 筆
  // ...
};
```

### Q: 如何添加新的語言？
**A**: 在 `constants-eyu.ts` 的 `SUPPORTED_LANGUAGES` 中添加：
```typescript
{ code: 'new-lang', name: 'New Language', wordsPerMinute: 140 }
```

### Q: 登入後如何保持狀態？
**A**: Token 會存在 localStorage 中，刷新頁面後需要重新登入。可以修改 `EYUApp.tsx` 添加持久化邏輯。

---

## 📊 效能優化建議

### 前端優化
1. **代碼分割**: 使用 React.lazy() 懶加載組件
2. **虛擬滾動**: 處理大量數據時使用 react-window
3. **防抖節流**: 搜尋、輸入事件使用 debounce
4. **快取**: 使用 React Query 或 SWR 快取 API 數據

### 範例：添加 React Query
```bash
npm install @tanstack/react-query
```

```tsx
import { useQuery } from '@tanstack/react-query';

const { data, isLoading } = useQuery({
  queryKey: ['projects'],
  queryFn: projectApi.list,
});
```

---

## 🔒 安全性檢查清單

- [ ] HTTPS 部署
- [ ] Token 過期處理
- [ ] CSRF Token
- [ ] XSS 防護（輸入清理）
- [ ] 檔案類型驗證
- [ ] 檔案大小限制
- [ ] Rate Limiting
- [ ] 敏感數據加密

---

## 🧪 測試建議

### 單元測試（使用 Vitest）
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

測試範例：
```typescript
import { render, screen } from '@testing-library/react';
import AuthForm from './components/eyu/AuthForm';

test('renders login form', () => {
  render(<AuthForm onAuthSuccess={() => {}} />);
  expect(screen.getByText('登入')).toBeInTheDocument();
});
```

### E2E 測試（使用 Playwright）
```bash
npm install -D @playwright/test
```

---

## 📦 部署

### Vercel 部署
1. 連接 GitHub 倉庫
2. 設定環境變數
3. 自動部署

### Netlify 部署
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Docker 部署
建立 `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

---

## 🔗 相關資源

- [React 文檔](https://react.dev/)
- [TypeScript 文檔](https://www.typescriptlang.org/)
- [Vite 文檔](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

---

## 📞 技術支援

如有問題或需要協助，請：
1. 查看 `IMPLEMENTATION_SUMMARY.md` 了解詳細實作
2. 查看 `README-EYU.md` 了解功能說明
3. 聯絡開發團隊

---

## ✅ 檢查清單

在開始開發前，確保：

- [x] Node.js 已安裝（v18+）
- [x] npm 或 yarn 已安裝
- [x] 環境變數已設定
- [x] 後端 API 已準備（或使用 mock）
- [x] Git 已初始化
- [x] 編輯器已設定（推薦 VS Code + ESLint + Prettier）

---

**祝開發順利！🎉**
