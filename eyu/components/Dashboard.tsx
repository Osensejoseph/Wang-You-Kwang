import React, { useState, useEffect } from 'react';
import { ProjectIcon, LoadingSpinner, TrashIcon, CopyIcon, EditIcon } from './icons';
import { getProjects, createProject, deleteProject, duplicateProject } from '../services/apiService';
import type { Project } from '../types';

interface DashboardProps {
  onSelectProject: (project: Project) => void;
  onCreateProject: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectProject, onCreateProject }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setIsLoading(true);
      const data = await getProjects();
      setProjects(data);
    } catch (error) {
      console.error('加载项目失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    try {
      setIsCreating(true);
      const project = await createProject(newProjectName.trim());
      setProjects([project, ...projects]);
      setShowCreateModal(false);
      setNewProjectName('');
      onSelectProject(project);
    } catch (error) {
      console.error('创建项目失败:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteProject = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('確定要刪除此專案嗎？')) return;

    try {
      await deleteProject(id);
      setProjects(projects.filter(p => p.id !== id));
    } catch (error) {
      console.error('删除项目失败:', error);
    }
  };

  const handleDuplicateProject = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const duplicated = await duplicateProject(id);
      setProjects([duplicated, ...projects]);
    } catch (error) {
      console.error('复制项目失败:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      draft: 'bg-gray-600 text-gray-200',
      generating: 'bg-yellow-600 text-yellow-200',
      completed: 'bg-green-600 text-green-200',
      error: 'bg-red-600 text-red-200',
    };
    const labels = {
      draft: '草稿',
      generating: '生成中',
      completed: '已完成',
      error: '錯誤',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status as keyof typeof styles] || styles.draft}`}>
        {labels[status as keyof typeof labels] || status}
      </span>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
          專案列表
        </h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
        >
          <ProjectIcon className="w-5 h-5" />
          建立新專案
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <LoadingSpinner className="w-8 h-8" />
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20 bg-gray-800/50 rounded-lg border border-gray-700">
          <ProjectIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">尚無專案，請建立您的第一個專案</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-indigo-500 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <ProjectIcon className="w-6 h-6 text-indigo-400" />
                  <h3 className="text-xl font-bold text-white">{project.name}</h3>
                </div>
                {getStatusBadge(project.status)}
              </div>

              {project.goal && (
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.goal}</p>
              )}

              <div className="text-sm text-gray-500 mb-4">
                <p>建立時間: {new Date(project.createdAt).toLocaleDateString('zh-TW')}</p>
                {project.totalAudience && (
                  <p>名單數: {project.totalAudience} 人</p>
                )}
                {project.generatedCount !== undefined && (
                  <p>已生成: {project.generatedCount} / {project.totalAudience || 0}</p>
                )}
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-700">
                <button
                  onClick={(e) => handleDuplicateProject(project.id, e)}
                  className="flex-1 py-2 px-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <CopyIcon className="w-4 h-4" />
                  複製
                </button>
                <button
                  onClick={(e) => handleDeleteProject(project.id, e)}
                  className="flex-1 py-2 px-3 bg-red-700/30 hover:bg-red-700/50 text-red-300 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <TrashIcon className="w-4 h-4" />
                  刪除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-4">建立新專案</h2>
            <form onSubmit={handleCreateProject}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">專案名稱</label>
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white"
                  placeholder="例如：11月投資月報"
                  required
                  autoFocus
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false);
                    setNewProjectName('');
                  }}
                  className="flex-1 py-2 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={isCreating || !newProjectName.trim()}
                  className="flex-1 py-2 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isCreating && <LoadingSpinner className="w-4 h-4" />}
                  建立
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
