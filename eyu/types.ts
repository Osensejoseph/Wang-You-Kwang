// EYU 模块类型定义

export enum ProjectStatus {
  DRAFT = 'draft',
  GENERATING = 'generating',
  COMPLETED = 'completed',
  ERROR = 'error',
}

export enum GenerationStatus {
  PENDING = 'pending',
  GENERATING = 'generating',
  COMPLETED = 'completed',
  ERROR = 'error',
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  status: ProjectStatus;
  goal?: string; // 行销目的
  language?: string; // 目标语言
  duration?: number; // 分钟数
  totalAudience?: number; // 总名单数
  generatedCount?: number; // 已生成数量
}

export interface Asset {
  id: string;
  projectId: string;
  type: 'pdf' | 'ppt' | 'word' | 'url';
  name: string;
  url?: string;
  content?: string; // 解析后的内容
  uploadedAt: string;
}

export interface AudienceMember {
  id: string;
  projectId: string;
  uniqueId: string; // 唯一识别码
  name: string;
  title?: string; // 称谓
  tags?: Record<string, any>; // 动态标签字段（年龄、性别、职业等）
  generatedContent?: string; // 生成的文案
  generationStatus: GenerationStatus;
  errorMessage?: string;
  generatedAt?: string;
}

export interface GenerationConfig {
  projectId: string;
  language: string; // 目标语言
  duration: number; // 分钟数
  goal?: string; // 行销目的（AI推荐或手动输入）
  temperature?: number; // LLM temperature
}

export interface GenerationRequest {
  projectId: string;
  mode: 'page' | 'batch' | 'all';
  pageStart?: number;
  pageEnd?: number;
  offset?: number;
  limit?: number;
}

export interface AIGoalRecommendation {
  id: string;
  title: string;
  description: string;
  prompt: string;
}

export interface ExportOptions {
  format: 'excel' | 'json';
  includeFields: string[];
}

export enum EYUStep {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  PROJECT_CONFIG = 'PROJECT_CONFIG',
  GENERATION = 'GENERATION',
  EXPORT = 'EXPORT',
}

export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  role: 'admin' | 'user';
}
