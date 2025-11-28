# OVIDEO - 影片製作神器 + EYU 千人千面引擎

這是一個基於 AI 的影片製作與個性化行銷內容生成平台。

## 專案架構

### 1. OVIDEO（原有功能）
AI 驅動的全自動影片生成工具

### 2. EYU 千人千面引擎（新功能模組）
企業級個性化行銷內容生成引擎

## EYU 功能模組

### 核心價值
透過結合「產品知識庫 (RAG)」與「第一方客戶數據」，利用大模型 (LLM) 針對成千上萬的目標對象，自動生成「千人千面」的專屬行銷文案。

### 主要功能

#### 1. 認證系統
- 企業用戶註冊/登入
- JWT Token 驗證
- RBAC 權限控管

#### 2. 專案管理
- 建立、編輯、刪除、複製專案
- 專案狀態追蹤（草稿/生成中/已完成）
- 專案列表與搜尋

#### 3. 知識庫構建
- 支援上傳 PDF, PPT, Word 文件
- 支援 URL 網頁內容抓取
- 自動解析與向量化處理

#### 4. 第一方數據管理
- Excel/CSV 批量上傳
- 動態欄位映射（Schema-less）
- 數據預覽與驗證

#### 5. AI 策略推薦
- 基於素材與名單的 AI 分析
- 自動推薦 3-5 個行銷策略
- 支援手動自訂目標

#### 6. 生成配置
- 支援 20+ 種語言
- 時長控制（1-10 分鐘）
- 自動字數計算
- 自訂提示詞

#### 7. 工作台
- 分頁顯示（每頁 10 筆）
- 單頁/批量/全部生成
- 即時進度追蹤
- 內容編輯與重新生成

#### 8. 匯出功能
- Excel 下載
- API 介面（JSON）
- 可選包含原始數據
- 優先使用編輯內容

## 技術架構

### 前端
- **框架**: React 19 + TypeScript
- **構建工具**: Vite
- **樣式**: Tailwind CSS (inline)
- **狀態管理**: React Hooks

### 後端 API（需要實作）
- 認證 API (`/api/auth/login`, `/api/auth/register`)
- 專案 API (`/api/projects/...`)
- 素材 API (`/api/projects/{id}/assets`)
- 名單 API (`/api/projects/{id}/audience`)
- 生成 API (`/api/projects/{id}/generate`)
- 匯出 API (`/api/projects/{id}/export`)

### AI/LLM 整合
- RAG (Retrieval-Augmented Generation)
- 向量資料庫（用於知識庫）
- LLM API（用於內容生成）

## 檔案結構

```
/workspace
├── App.tsx                           # 主應用入口
├── types-eyu.ts                      # EYU 類型定義
├── constants-eyu.ts                  # EYU 常數配置
├── components/
│   ├── eyu/
│   │   ├── EYUApp.tsx               # EYU 主應用
│   │   ├── AuthForm.tsx             # 認證表單
│   │   ├── ProjectDashboard.tsx     # 專案儀表板
│   │   ├── CreateProjectModal.tsx   # 建立專案彈窗
│   │   ├── KnowledgeBaseUploader.tsx # 知識庫上傳
│   │   ├── CustomerDataImporter.tsx  # 客戶數據匯入
│   │   ├── StrategyRecommendation.tsx # AI 策略推薦
│   │   ├── GenerationConfigPanel.tsx # 生成配置面板
│   │   ├── WorkspaceGrid.tsx        # 工作台網格
│   │   └── ExportPanel.tsx          # 匯出面板
│   └── icons.tsx                     # 圖標組件
├── services/
│   ├── eyuApiService.ts             # EYU API 服務層
│   └── geminiService.ts             # Gemini AI 服務
└── README.md                         # 專案文檔
```

## 開發指南

### 安裝依賴
```bash
npm install
```

### 開發模式
```bash
npm run dev
```

### 構建生產版本
```bash
npm run build
```

### 預覽生產版本
```bash
npm run preview
```

## 環境變數

創建 `.env` 檔案：

```env
# EYU API 端點
VITE_EYU_API_URL=http://localhost:3000/api

# Google Gemini API（用於原有 OVIDEO 功能）
VITE_GEMINI_API_KEY=your_api_key_here
```

## API 規格草案

### 認證
- `POST /api/auth/login` - 用戶登入
- `POST /api/auth/register` - 用戶註冊
- `GET /api/auth/me` - 獲取當前用戶

### 專案管理
- `GET /api/projects` - 列出所有專案
- `POST /api/projects` - 建立新專案
- `GET /api/projects/{id}` - 獲取專案詳情
- `PATCH /api/projects/{id}` - 更新專案
- `DELETE /api/projects/{id}` - 刪除專案
- `POST /api/projects/{id}/duplicate` - 複製專案

### 知識庫
- `POST /api/projects/{id}/assets` - 上傳素材（文件或 URL）
- `DELETE /api/projects/{id}/assets/{assetId}` - 刪除素材
- `GET /api/projects/{id}/assets/{assetId}` - 獲取素材狀態

### 客戶數據
- `POST /api/projects/{id}/audience` - 上傳客戶名單
- `GET /api/projects/{id}/audience` - 獲取客戶名單（分頁）

### 策略設定
- `GET /api/projects/{id}/strategy/recommend` - 獲取 AI 推薦策略
- `POST /api/projects/{id}/strategy` - 設定行銷目標

### 生成
- `POST /api/projects/{id}/config` - 配置生成參數
- `POST /api/projects/{id}/generate` - 觸發生成
- `GET /api/projects/{id}/generate/{taskId}/progress` - 獲取生成進度
- `GET /api/projects/{id}/results` - 獲取生成結果（分頁）
- `PATCH /api/projects/{id}/results/{resultId}` - 更新生成結果
- `POST /api/projects/{id}/regenerate/{customerId}` - 重新生成單筆

### 匯出
- `POST /api/projects/{id}/export` - 下載 Excel
- `GET /api/projects/{id}/export/json` - 獲取 JSON 數據

## 非功能性需求

### 性能
- 支援多線程處理
- Queue 機制處理大量請求
- 避免 timeout

### 安全性
- PII 數據加密存儲
- 符合 GDPR/個資法
- Token 驗證
- 數據隔離

### 可靠性
- LLM Temperature 控制
- Hallucination 防護
- 錯誤處理與重試機制

## 多語言支援

系統支援以下語言的內容生成：

- 繁體中文 (zh-TW)
- 简体中文 (zh-CN)
- English (en)
- 日本語 (ja)
- 한국어 (ko)
- ไทย (th)
- Tiếng Việt (vi)
- Español (es)
- Français (fr)
- Deutsch (de)
- Italiano (it)
- Português (pt)
- Русский (ru)
- العربية (ar)
- हिन्दी (hi)
- Bahasa Indonesia (id)
- Bahasa Melayu (ms)
- Türkçe (tr)
- Polski (pl)
- Nederlands (nl)

## 使用流程

1. **註冊/登入** - 企業用戶建立帳號
2. **建立專案** - 設定專案名稱與描述
3. **上傳素材** - 上傳產品文件或提供網址
4. **匯入名單** - 上傳客戶 Excel/CSV 檔案
5. **設定策略** - 選擇 AI 推薦或自訂行銷目標
6. **配置生成** - 選擇語言、時長等參數
7. **批量生成** - 在工作台進行內容生成
8. **編輯優化** - 手動調整生成的內容
9. **匯出結果** - 下載 Excel 或透過 API 獲取

## 未來擴展

- [ ] 多模型支援（Claude, GPT-4, Gemini）
- [ ] A/B 測試功能
- [ ] 效果分析儀表板
- [ ] 與 CRM/EDM 系統整合
- [ ] 多媒體內容生成（圖片、影片）
- [ ] 協作功能（多人編輯）
- [ ] 版本控制

## 授權

此專案為內部專案，版權所有。

## 聯絡方式

如有問題或建議，請聯絡開發團隊。
