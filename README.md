# OVIDEO + EYU 千人千面引擎

這是一個整合了兩個強大 AI 功能的平台：
1. **OVIDEO** - AI 驅動的全自動影片生成工具  
2. **EYU** - 企業級個性化行銷內容生成引擎（千人千面）✨

---

## 🎯 專案概述

### OVIDEO（原有功能）
AI 自動生成故事分鏡、圖片、影片和旁白的創意工具。

### EYU 千人千面引擎（新功能 ✨）
**核心價值**：透過結合「產品知識庫 (RAG)」與「第一方客戶數據」，利用大模型 (LLM) 針對成千上萬的目標對象，自動生成「千人千面」的專屬行銷文案。

---

## 🚀 快速開始

### 安裝
```bash
npm install
```

### 開發
```bash
npm run dev
```
應用會在 `http://localhost:5173` 啟動。

### 構建
```bash
npm run build
```

### 預覽
```bash
npm run preview
```

---

## ✨ EYU 功能特色

### 1️⃣ 認證系統
- 企業用戶註冊/登入
- JWT Token 驗證

### 2️⃣ 專案管理
- 建立、編輯、刪除、複製專案
- 專案狀態追蹤
- 搜尋與篩選

### 3️⃣ 知識庫構建
- 📄 上傳 PDF, PPT, Word
- 🔗 輸入 URL 網頁連結
- 🤖 自動解析與向量化

### 4️⃣ 客戶數據管理
- 📊 Excel/CSV 批量上傳
- 🔄 動態欄位映射
- 👁️ 數據預覽與驗證

### 5️⃣ AI 策略推薦
- 💡 AI 自動推薦 3-5 個行銷策略
- ✍️ 支援手動自訂目標

### 6️⃣ 生成配置
- 🌍 支援 20+ 種語言
- ⏱️ 時長控制（1-10 分鐘）
- 🔢 自動字數計算

### 7️⃣ 工作台
- 📑 分頁顯示（每頁 10 筆）
- 🚀 單頁/批量/全部生成
- 📊 即時進度追蹤
- ✏️ 內容編輯功能

### 8️⃣ 匯出功能
- 📥 Excel 下載
- 🔌 API 介面（JSON）

---

## 📁 專案結構

```
/workspace
├── App.tsx                           # 主應用入口
├── types-eyu.ts                      # EYU 類型定義
├── constants-eyu.ts                  # EYU 常數配置
│
├── components/eyu/                   # EYU 組件 (10 個)
│   ├── EYUApp.tsx                   # ✨ EYU 主應用
│   ├── AuthForm.tsx                 # 🔐 認證表單
│   ├── ProjectDashboard.tsx         # 📊 專案儀表板
│   ├── CreateProjectModal.tsx       # ➕ 建立專案
│   ├── KnowledgeBaseUploader.tsx    # 📚 知識庫上傳
│   ├── CustomerDataImporter.tsx     # 👥 客戶數據匯入
│   ├── StrategyRecommendation.tsx   # 💡 AI 策略推薦
│   ├── GenerationConfigPanel.tsx    # ⚙️ 生成配置
│   ├── WorkspaceGrid.tsx            # 🎨 工作台
│   └── ExportPanel.tsx              # 📥 匯出面板
│
├── services/
│   ├── eyuApiService.ts             # 🔌 EYU API 服務
│   └── geminiService.ts             # 🤖 Gemini AI 服務
│
└── 文檔/
    ├── README.md                     # 本檔案
    ├── README-EYU.md                 # EYU 詳細說明
    ├── QUICK_START.md                # 快速開始指南
    ├── ARCHITECTURE.md               # 架構圖與流程
    └── IMPLEMENTATION_SUMMARY.md     # 實作總結
```

---

## 🔧 技術棧

- **前端**: React 19 + TypeScript + Vite
- **樣式**: Tailwind CSS (inline)
- **狀態管理**: React Hooks
- **後端（待實作）**: Node.js/Python + PostgreSQL + Vector DB + LLM API

---

## 🌍 多語言支援

EYU 支援 20+ 種語言的內容生成：

繁體中文、简体中文、English、日本語、한국어、ไทย、Tiếng Việt、Español、Français、Deutsch、Italiano、Português、Русский、العربية、हिन्दी、Bahasa Indonesia、Bahasa Melayu、Türkçe、Polski、Nederlands

---

## 📊 統計資訊

- **EYU 模組總計**: 2,519 行代碼
- **10 個 UI 組件**: 完整功能實作  
- **TypeScript 100% 覆蓋**: 完整類型安全
- **構建產物**: ~490KB (gzip: ~120KB)

---

## 📚 文檔導航

### 新手入門
1. 📖 [README.md](./README.md) - 專案概述（本檔案）
2. 🚀 [QUICK_START.md](./QUICK_START.md) - 快速開始指南
3. 📐 [ARCHITECTURE.md](./ARCHITECTURE.md) - 架構圖與流程

### 深入了解
4. 📋 [README-EYU.md](./README-EYU.md) - EYU 詳細功能說明
5. ✅ [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - 實作總結

---

## 🎯 使用流程（8 步驟）

```
1. 登入/註冊 → 2. 選擇專案 → 3. 上傳素材 → 4. 匯入名單
    ↓
5. 設定策略 → 6. 配置參數 → 7. 批量生成 → 8. 匯出結果
```

---

## 🔑 環境變數

創建 `.env` 檔案：

```env
# EYU API 端點
VITE_EYU_API_URL=http://localhost:3000/api

# Google Gemini API（用於 OVIDEO）
VITE_GEMINI_API_KEY=your_api_key_here
```

---

## ✅ 進度檢查清單

### 前端 ✅ (100% 完成)
- [x] 認證系統
- [x] 專案管理
- [x] 知識庫上傳 UI
- [x] 客戶數據匯入 UI
- [x] AI 策略推薦 UI
- [x] 生成配置面板
- [x] 工作台網格
- [x] 批量生成邏輯
- [x] 進度追蹤 UI
- [x] 內容編輯功能
- [x] 匯出功能 UI
- [x] 多語言支援
- [x] 響應式設計

### 後端 ⏳ (待實作)
- [ ] API 端點實作
- [ ] 資料庫設計
- [ ] RAG 引擎實作
- [ ] LLM API 整合
- [ ] 批量生成隊列
- [ ] Excel 生成功能

---

## 📋 後端 API 需求

EYU 需要以下後端 API 支援（共 25+ 個端點）：

- **認證**: login, register, me
- **專案管理**: CRUD + duplicate
- **知識庫**: 上傳、刪除、狀態查詢
- **客戶數據**: 上傳、分頁查詢
- **AI 策略**: 推薦、設定
- **生成**: 配置、執行、進度、結果
- **匯出**: Excel、JSON

詳細 API 規格請參考 [README-EYU.md](./README-EYU.md)

---

## 🚀 部署

### Vercel（推薦）
1. 連接 GitHub 倉庫
2. 設定環境變數
3. 自動部署 ✨

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

---

## 🎓 學習資源

- [React 官方文檔](https://react.dev/)
- [TypeScript 官方文檔](https://www.typescriptlang.org/)
- [Vite 官方文檔](https://vitejs.dev/)

---

## 📝 授權

此專案為內部專案，版權所有。

---

**狀態**: ✅ 前端開發完成 | ⏳ 後端待實作  
**版本**: v1.0  
**日期**: 2025-11-29

---

**立即開始**: 參閱 [QUICK_START.md](./QUICK_START.md) 快速啟動專案！🚀
