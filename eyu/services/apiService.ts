// EYU API 服务层
import type { 
  Project, 
  Asset, 
  AudienceMember, 
  GenerationConfig, 
  GenerationRequest,
  AIGoalRecommendation,
  User 
} from '../types';

const API_BASE_URL = '/api';

// 认证相关
export const login = async (email: string, password: string): Promise<{ token: string; user: User }> => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) throw new Error('登录失败');
  return response.json();
};

export const register = async (email: string, password: string, name: string, company?: string): Promise<{ token: string; user: User }> => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name, company }),
  });
  if (!response.ok) throw new Error('注册失败');
  return response.json();
};

// 项目相关
export const getProjects = async (): Promise<Project[]> => {
  const response = await fetch(`${API_BASE_URL}/projects`);
  if (!response.ok) throw new Error('获取项目列表失败');
  return response.json();
};

export const createProject = async (name: string, goal?: string): Promise<Project> => {
  const response = await fetch(`${API_BASE_URL}/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, goal }),
  });
  if (!response.ok) throw new Error('创建项目失败');
  return response.json();
};

export const updateProject = async (id: string, updates: Partial<Project>): Promise<Project> => {
  const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!response.ok) throw new Error('更新项目失败');
  return response.json();
};

export const deleteProject = async (id: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('删除项目失败');
};

export const duplicateProject = async (id: string): Promise<Project> => {
  const response = await fetch(`${API_BASE_URL}/projects/${id}/duplicate`, {
    method: 'POST',
  });
  if (!response.ok) throw new Error('复制项目失败');
  return response.json();
};

// 素材相关
export const uploadAsset = async (projectId: string, file: File | string, type: 'file' | 'url'): Promise<Asset> => {
  const formData = new FormData();
  if (type === 'file') {
    formData.append('file', file as File);
  } else {
    formData.append('url', file as string);
  }
  formData.append('type', type);

  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/assets`, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) throw new Error('上传素材失败');
  return response.json();
};

export const getAssets = async (projectId: string): Promise<Asset[]> => {
  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/assets`);
  if (!response.ok) throw new Error('获取素材列表失败');
  return response.json();
};

export const deleteAsset = async (projectId: string, assetId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/assets/${assetId}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('删除素材失败');
};

// 客户名单相关
export const uploadAudience = async (projectId: string, file: File): Promise<{ total: number; preview: AudienceMember[] }> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/audience`, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) throw new Error('导入名单失败');
  return response.json();
};

export const getAudience = async (projectId: string, page: number = 1, limit: number = 10): Promise<{ 
  data: AudienceMember[]; 
  total: number; 
  page: number; 
  totalPages: number;
}> => {
  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/audience?page=${page}&limit=${limit}`);
  if (!response.ok) throw new Error('获取名单失败');
  return response.json();
};

// AI 推荐
export const getAIGoalRecommendations = async (projectId: string): Promise<AIGoalRecommendation[]> => {
  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/recommendations`);
  if (!response.ok) throw new Error('获取AI推荐失败');
  return response.json();
};

// 生成相关
export const generateContent = async (request: GenerationRequest): Promise<{ jobId: string; message: string }> => {
  const response = await fetch(`${API_BASE_URL}/projects/${request.projectId}/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!response.ok) throw new Error('触发生成失败');
  return response.json();
};

export const getGenerationResults = async (
  projectId: string, 
  page: number = 1, 
  limit: number = 10
): Promise<{ 
  data: AudienceMember[]; 
  total: number; 
  page: number; 
  totalPages: number;
  progress?: number;
}> => {
  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/results?page=${page}&limit=${limit}`);
  if (!response.ok) throw new Error('获取生成结果失败');
  return response.json();
};

export const updateGeneratedContent = async (
  projectId: string, 
  audienceId: string, 
  content: string
): Promise<AudienceMember> => {
  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/audience/${audienceId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ generatedContent: content }),
  });
  if (!response.ok) throw new Error('更新文案失败');
  return response.json();
};

// 导出相关
export const exportToExcel = async (projectId: string): Promise<Blob> => {
  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/export?format=excel`);
  if (!response.ok) throw new Error('导出失败');
  return response.blob();
};

export const exportToJSON = async (projectId: string): Promise<any> => {
  const response = await fetch(`${API_BASE_URL}/projects/${projectId}/export?format=json`);
  if (!response.ok) throw new Error('导出失败');
  return response.json();
};
