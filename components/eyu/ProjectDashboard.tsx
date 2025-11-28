import React, { useState, useEffect } from 'react';
import { projectApi } from '../../services/eyuApiService';
import type { Project } from '../../types-eyu';
import { PlusIcon, EditIcon, TrashIcon, CopyIcon, FolderIcon } from '../icons';

interface ProjectDashboardProps {
  onSelectProject: (project: Project) => void;
  onCreateProject: () => void;
}

const ProjectDashboard: React.FC<ProjectDashboardProps> = ({
  onSelectProject,
  onCreateProject,
}) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setIsLoading(true);
      const data = await projectApi.list();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '載入專案失敗');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (projectId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('確定要刪除此專案嗎？')) return;

    try {
      await projectApi.delete(projectId);
      setProjects(projects.filter((p) => p.id !== projectId));
    } catch (err) {
      alert('刪除失敗: ' + (err instanceof Error ? err.message : '未知錯誤'));
    }
  };

  const handleDuplicate = async (projectId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const newProject = await projectApi.duplicate(projectId);
      setProjects([newProject, ...projects]);
    } catch (err) {
      alert('複製失敗: ' + (err instanceof Error ? err.message : '未知錯誤'));
    }
  };

  const getStatusBadge = (status: Project['status']) => {
    const styles = {
      draft: 'bg-gray-500/20 text-gray-300 border-gray-500/50',
      generating: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
      completed: 'bg-green-500/20 text-green-300 border-green-500/50',
      error: 'bg-red-500/20 text-red-300 border-red-500/50',
    };

    const labels = {
      draft: '草稿',
      generating: '生成中',
      completed: '已完成',
      error: '錯誤',
    };

    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[status]}`}
      >
        {labels[status]}
      </span>
    );
  };

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            專案儀表板
          </h1>
          <p className="text-gray-400 mt-2">管理您的行銷專案</p>
        </div>

        <button
          onClick={onCreateProject}
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          <PlusIcon className="w-5 h-5" />
          建立新專案
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="搜尋專案..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-96 px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 mb-6 text-red-400">
          {error}
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="bg-gray-800/30 border border-gray-700 rounded-lg p-12 text-center">
          <FolderIcon className="w-16 h-16 text-gray-500 mx-auto mb-4" />
          <p className="text-gray-400 text-lg mb-4">
            {searchQuery ? '沒有符合的專案' : '還沒有任何專案'}
          </p>
          {!searchQuery && (
            <button
              onClick={onCreateProject}
              className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              建立第一個專案
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
                  {project.name}
                </h3>
                {getStatusBadge(project.status)}
              </div>

              {project.description && (
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
              )}

              <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                <span>
                  建立時間: {new Date(project.createdAt).toLocaleDateString('zh-TW')}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
                <span className="bg-gray-700/50 px-2 py-1 rounded">
                  {project.knowledgeBase?.length || 0} 個素材
                </span>
                <span className="bg-gray-700/50 px-2 py-1 rounded">
                  {project.customerData?.length || 0} 筆名單
                </span>
                <span className="bg-gray-700/50 px-2 py-1 rounded">
                  {project.results?.length || 0} 筆結果
                </span>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-700">
                <button
                  onClick={(e) => handleDuplicate(project.id, e)}
                  className="flex-1 flex items-center justify-center gap-2 bg-gray-700/50 hover:bg-gray-700 text-gray-300 py-2 px-3 rounded transition-colors"
                  title="複製專案"
                >
                  <CopyIcon className="w-4 h-4" />
                  <span className="text-xs">複製</span>
                </button>
                <button
                  onClick={(e) => handleDelete(project.id, e)}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 py-2 px-3 rounded transition-colors"
                  title="刪除專案"
                >
                  <TrashIcon className="w-4 h-4" />
                  <span className="text-xs">刪除</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectDashboard;
