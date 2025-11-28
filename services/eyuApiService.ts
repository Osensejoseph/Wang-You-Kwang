// EYU API Service Layer
import type {
  Project,
  KnowledgeBaseItem,
  CustomerRecord,
  GenerationResult,
  GenerationTask,
  GenerationProgress,
  User,
  ExportOptions,
} from '../types-eyu';

const API_BASE_URL = import.meta.env.VITE_EYU_API_URL || 'http://localhost:3000/api';

// Helper function for API calls
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('eyu_token');
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `API Error: ${response.status}`);
  }

  return response.json();
}

// Authentication APIs
export const authApi = {
  login: async (email: string, password: string) => {
    const data = await apiCall<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    localStorage.setItem('eyu_token', data.token);
    return data;
  },

  register: async (email: string, password: string, companyName: string) => {
    return apiCall<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, companyName }),
    });
  },

  logout: () => {
    localStorage.removeItem('eyu_token');
  },

  getCurrentUser: async () => {
    return apiCall<User>('/auth/me');
  },
};

// Project APIs
export const projectApi = {
  list: async () => {
    return apiCall<Project[]>('/projects');
  },

  get: async (projectId: string) => {
    return apiCall<Project>(`/projects/${projectId}`);
  },

  create: async (name: string, description?: string) => {
    return apiCall<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify({ name, description }),
    });
  },

  update: async (projectId: string, updates: Partial<Project>) => {
    return apiCall<Project>(`/projects/${projectId}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  delete: async (projectId: string) => {
    return apiCall<void>(`/projects/${projectId}`, {
      method: 'DELETE',
    });
  },

  duplicate: async (projectId: string) => {
    return apiCall<Project>(`/projects/${projectId}/duplicate`, {
      method: 'POST',
    });
  },
};

// Knowledge Base APIs
export const knowledgeBaseApi = {
  uploadFile: async (projectId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const token = localStorage.getItem('eyu_token');
    const response = await fetch(
      `${API_BASE_URL}/projects/${projectId}/assets`,
      {
        method: 'POST',
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error('File upload failed');
    }

    return response.json() as Promise<KnowledgeBaseItem>;
  },

  uploadURL: async (projectId: string, url: string) => {
    return apiCall<KnowledgeBaseItem>(`/projects/${projectId}/assets`, {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  },

  delete: async (projectId: string, assetId: string) => {
    return apiCall<void>(`/projects/${projectId}/assets/${assetId}`, {
      method: 'DELETE',
    });
  },

  getStatus: async (projectId: string, assetId: string) => {
    return apiCall<KnowledgeBaseItem>(
      `/projects/${projectId}/assets/${assetId}`
    );
  },
};

// Customer Data APIs
export const customerDataApi = {
  upload: async (projectId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const token = localStorage.getItem('eyu_token');
    const response = await fetch(
      `${API_BASE_URL}/projects/${projectId}/audience`,
      {
        method: 'POST',
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error('Customer data upload failed');
    }

    return response.json() as Promise<{
      records: CustomerRecord[];
      totalCount: number;
      columns: string[];
    }>;
  },

  get: async (projectId: string, page: number = 1, pageSize: number = 10) => {
    return apiCall<{
      records: CustomerRecord[];
      totalCount: number;
      currentPage: number;
      totalPages: number;
    }>(`/projects/${projectId}/audience?page=${page}&pageSize=${pageSize}`);
  },
};

// Strategy & Goal APIs
export const strategyApi = {
  getRecommendations: async (projectId: string) => {
    return apiCall<{ recommendations: string[] }>(
      `/projects/${projectId}/strategy/recommend`
    );
  },

  setGoal: async (projectId: string, goal: string) => {
    return apiCall<Project>(`/projects/${projectId}/strategy`, {
      method: 'POST',
      body: JSON.stringify({ marketingGoal: goal }),
    });
  },
};

// Generation APIs
export const generationApi = {
  configure: async (projectId: string, config: any) => {
    return apiCall<Project>(`/projects/${projectId}/config`, {
      method: 'POST',
      body: JSON.stringify(config),
    });
  },

  generate: async (projectId: string, task: GenerationTask) => {
    return apiCall<{ taskId: string }>(`/projects/${projectId}/generate`, {
      method: 'POST',
      body: JSON.stringify(task),
    });
  },

  getProgress: async (projectId: string, taskId: string) => {
    return apiCall<GenerationProgress>(
      `/projects/${projectId}/generate/${taskId}/progress`
    );
  },

  getResults: async (
    projectId: string,
    page: number = 1,
    pageSize: number = 10
  ) => {
    return apiCall<{
      results: GenerationResult[];
      totalCount: number;
      currentPage: number;
      totalPages: number;
    }>(`/projects/${projectId}/results?page=${page}&pageSize=${pageSize}`);
  },

  updateResult: async (
    projectId: string,
    resultId: string,
    editedContent: string
  ) => {
    return apiCall<GenerationResult>(
      `/projects/${projectId}/results/${resultId}`,
      {
        method: 'PATCH',
        body: JSON.stringify({ editedContent }),
      }
    );
  },

  regenerateSingle: async (projectId: string, customerId: string) => {
    return apiCall<GenerationResult>(
      `/projects/${projectId}/regenerate/${customerId}`,
      {
        method: 'POST',
      }
    );
  },
};

// Export APIs
export const exportApi = {
  downloadExcel: async (projectId: string, options: ExportOptions) => {
    const token = localStorage.getItem('eyu_token');
    const response = await fetch(
      `${API_BASE_URL}/projects/${projectId}/export`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(options),
      }
    );

    if (!response.ok) {
      throw new Error('Export failed');
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `project-${projectId}-export.xlsx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  },

  getApiData: async (projectId: string) => {
    return apiCall<{
      projectId: string;
      results: GenerationResult[];
    }>(`/projects/${projectId}/export/json`);
  },
};
