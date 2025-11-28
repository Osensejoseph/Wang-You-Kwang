// EYU Module Type Definitions

export interface User {
  id: string;
  email: string;
  companyName: string;
  role: 'admin' | 'user' | 'viewer';
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: 'draft' | 'generating' | 'completed' | 'error';
  marketingGoal?: string;
  aiRecommendedGoals?: string[];
  knowledgeBase: KnowledgeBaseItem[];
  customerData: CustomerRecord[];
  generationConfig: GenerationConfig;
  results: GenerationResult[];
  createdAt: Date;
  updatedAt: Date;
}

export interface KnowledgeBaseItem {
  id: string;
  type: 'pdf' | 'ppt' | 'word' | 'url';
  name: string;
  url?: string;
  file?: File;
  content?: string;
  status: 'uploading' | 'processing' | 'ready' | 'error';
  errorMessage?: string;
  uploadedAt: Date;
}

export interface CustomerRecord {
  id: string;
  [key: string]: any; // Dynamic schema support
}

export interface CustomerDataMeta {
  totalRecords: number;
  columns: ColumnDefinition[];
  uploadedAt: Date;
  fileName: string;
}

export interface ColumnDefinition {
  name: string;
  type: 'string' | 'number' | 'date' | 'boolean';
  isRequired: boolean;
  sampleValues?: any[];
}

export interface GenerationConfig {
  targetLanguage: Language;
  contentLanguage: Language;
  duration: number; // in minutes
  wordCount?: number; // calculated based on duration and language
  customPrompt?: string;
  temperature?: number;
}

export interface Language {
  code: string;
  name: string;
  wordsPerMinute: number;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'zh-TW', name: '繁體中文', wordsPerMinute: 150 },
  { code: 'zh-CN', name: '简体中文', wordsPerMinute: 150 },
  { code: 'en', name: 'English', wordsPerMinute: 140 },
  { code: 'ja', name: '日本語', wordsPerMinute: 160 },
  { code: 'ko', name: '한국어', wordsPerMinute: 145 },
  { code: 'th', name: 'ไทย', wordsPerMinute: 135 },
  { code: 'vi', name: 'Tiếng Việt', wordsPerMinute: 140 },
  { code: 'es', name: 'Español', wordsPerMinute: 140 },
  { code: 'fr', name: 'Français', wordsPerMinute: 140 },
  { code: 'de', name: 'Deutsch', wordsPerMinute: 140 },
  { code: 'it', name: 'Italiano', wordsPerMinute: 140 },
  { code: 'pt', name: 'Português', wordsPerMinute: 140 },
  { code: 'ru', name: 'Русский', wordsPerMinute: 140 },
  { code: 'ar', name: 'العربية', wordsPerMinute: 130 },
  { code: 'hi', name: 'हिन्दी', wordsPerMinute: 135 },
  { code: 'id', name: 'Bahasa Indonesia', wordsPerMinute: 140 },
  { code: 'ms', name: 'Bahasa Melayu', wordsPerMinute: 140 },
  { code: 'tr', name: 'Türkçe', wordsPerMinute: 140 },
  { code: 'pl', name: 'Polski', wordsPerMinute: 140 },
  { code: 'nl', name: 'Nederlands', wordsPerMinute: 140 },
];

export interface GenerationResult {
  id: string;
  customerId: string;
  customerData: CustomerRecord;
  generatedContent: string;
  status: 'pending' | 'generating' | 'success' | 'error';
  errorMessage?: string;
  generatedAt?: Date;
  editedContent?: string;
}

export interface GenerationTask {
  projectId: string;
  pageStart: number;
  pageEnd: number;
  mode: 'single-page' | 'batch' | 'all';
}

export interface GenerationProgress {
  total: number;
  completed: number;
  failed: number;
  percentage: number;
  currentBatch?: number;
  estimatedTimeRemaining?: number;
}

export enum EYUStep {
  DASHBOARD = 'DASHBOARD',
  PROJECT_CONFIG = 'PROJECT_CONFIG',
  KNOWLEDGE_BASE = 'KNOWLEDGE_BASE',
  CUSTOMER_DATA = 'CUSTOMER_DATA',
  STRATEGY_GOAL = 'STRATEGY_GOAL',
  GENERATION_CONFIG = 'GENERATION_CONFIG',
  WORKSPACE = 'WORKSPACE',
  EXPORT = 'EXPORT',
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalRecords: number;
}

export interface ExportOptions {
  format: 'excel' | 'api';
  includeOriginalData: boolean;
  includeEditedContent: boolean;
  columns?: string[];
}
