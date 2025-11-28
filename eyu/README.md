# EYU 千人千面引擎

EYU (Everyone You) 是 OVIDEO 平台的功能增强模块，旨在为企业客户提供大规模个性化营销文案生成能力。

## 功能特性

### 核心流程
1. **项目建立** - 创建新的营销项目
2. **上传素材** - 上传产品资料、投资报告等（PDF/PPT/Word/URL）
3. **导入名单** - 批量导入客户数据（Excel/CSV）
4. **设定目标** - AI 推荐或手动输入营销目的
5. **设定参数** - 选择语言、时长等生成配置
6. **批量生成** - 支持分页生成、批量生成、全部生成
7. **预览与导出** - 查看、编辑生成的文案，导出为 Excel 或通过 API 获取

### 主要功能

#### 1. 系统设定与权限
- 多语系界面（支持 20+ 种语言）
- 企业用户注册/登录（JWT Token 验证）
- 权限控管（RBAC）

#### 2. 项目管理
- 项目列表展示
- 创建、编辑、删除、复制项目
- 项目状态跟踪（草稿/生成中/已完成）

#### 3. 知识库构建
- 支持多种文件格式（PDF, PPT, Word）
- 支持网页链接（自动爬取）
- 自动解析与向量化处理

#### 4. 第一方数据管理
- Excel/CSV 批量导入
- 动态字段映射（Schema-less）
- 数据预览与清洗

#### 5. AI 推荐引擎
- 基于素材和名单特征自动推荐 3-5 个营销目的
- 支持手动输入自定义 Prompt

#### 6. 生成配置
- 20+ 种目标语言选择
- 时长控制（1-10 分钟）
- 自动计算目标字数（基于语言和时长）

#### 7. 生成执行
- 分页显示（10 笔/页）
- 单页生成
- 批量生成（指定页面范围）
- 全部生成（队列处理）
- 实时进度显示
- 文案手动编辑

#### 8. 导出模块
- Excel 下载
- RESTful API 接口

## 技术架构

### 前端
- React 19 + TypeScript
- Tailwind CSS（深色主题，与 OVIDEO 风格一致）
- Vite 构建工具

### 后端 API（需要实现）
- RESTful API
- JWT 认证
- 文件上传处理
- 队列系统（用于批量生成）

### AI 服务
- Google Gemini API（gemini-2.5-flash）
- 提示词工程
- Temperature 控制（防止 Hallucination）

## 文件结构

```
eyu/
├── components/          # React 组件
│   ├── Login.tsx        # 登录/注册
│   ├── Dashboard.tsx    # 项目列表
│   ├── ProjectConfig.tsx # 项目配置
│   ├── GenerationWorkspace.tsx # 生成工作台
│   ├── LanguageSelector.tsx # 语言选择器
│   └── icons.tsx        # 图标组件
├── services/            # 服务层
│   ├── apiService.ts    # API 调用
│   └── generationService.ts # 生成逻辑
├── types.ts             # TypeScript 类型定义
├── constants.ts         # 常量配置
├── i18n.ts             # 多语系支持
├── EYUApp.tsx          # 主应用组件
├── index.tsx           # 入口文件
└── README.md           # 说明文档
```

## 使用方式

### 开发环境

1. 确保已安装依赖：
```bash
npm install
```

2. 设置环境变量（`.env` 文件）：
```
GEMINI_API_KEY=your_api_key_here
```

3. 运行开发服务器：
```bash
npm run dev
```

### 访问 EYU 模块

目前 EYU 模块有独立的入口文件 `eyu/index.tsx`。要使用 EYU 模块，可以：

1. **方式一：修改主入口文件**
   修改 `index.tsx` 导入 EYUApp：
   ```tsx
   import EYUApp from './eyu/EYUApp';
   ```

2. **方式二：创建独立的 HTML 入口**
   创建 `eyu.html` 并指向 `eyu/index.tsx`

3. **方式三：在 OVIDEO 中添加模块切换**
   在主 App 中添加路由或模块选择器

## API 端点（需要后端实现）

### 认证
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/register` - 用户注册

### 项目
- `GET /api/projects` - 获取项目列表
- `POST /api/projects` - 创建项目
- `PATCH /api/projects/{id}` - 更新项目
- `DELETE /api/projects/{id}` - 删除项目
- `POST /api/projects/{id}/duplicate` - 复制项目

### 素材
- `POST /api/projects/{id}/assets` - 上传素材
- `GET /api/projects/{id}/assets` - 获取素材列表
- `DELETE /api/projects/{id}/assets/{assetId}` - 删除素材

### 客户名单
- `POST /api/projects/{id}/audience` - 导入名单
- `GET /api/projects/{id}/audience` - 获取名单（分页）
- `PATCH /api/projects/{id}/audience/{audienceId}` - 更新文案

### AI 推荐
- `GET /api/projects/{id}/recommendations` - 获取 AI 推荐

### 生成
- `POST /api/projects/{id}/generate` - 触发生成
- `GET /api/projects/{id}/results` - 获取生成结果（分页）

### 导出
- `GET /api/projects/{id}/export?format=excel` - 导出 Excel
- `GET /api/projects/{id}/export?format=json` - 导出 JSON

## 注意事项

1. **后端实现**：当前代码仅包含前端实现，所有 API 调用需要后端支持
2. **文件上传**：需要后端实现文件解析和向量化
3. **队列系统**：批量生成需要使用队列系统（如 Redis Queue）避免超时
4. **数据隐私**：客户名单（PII）需要加密存储，符合 GDPR/个资法
5. **并发控制**：需要实现适当的并发控制机制

## 未来改进

- [ ] 完整的后端实现
- [ ] 更完善的多语系支持（使用 i18next）
- [ ] 实时 WebSocket 进度更新
- [ ] 更强大的数据清洗功能
- [ ] 批量操作优化
- [ ] 性能监控和优化

## 许可证

与 OVIDEO 项目保持一致。
