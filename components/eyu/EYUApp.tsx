import React, { useState } from 'react';
import AuthForm from './AuthForm';
import ProjectDashboard from './ProjectDashboard';
import CreateProjectModal from './CreateProjectModal';
import KnowledgeBaseUploader from './KnowledgeBaseUploader';
import CustomerDataImporter from './CustomerDataImporter';
import StrategyRecommendation from './StrategyRecommendation';
import GenerationConfigPanel from './GenerationConfigPanel';
import WorkspaceGrid from './WorkspaceGrid';
import ExportPanel from './ExportPanel';
import type { User, Project, EYUStep, GenerationConfig } from '../../types-eyu';
import { authApi } from '../../services/eyuApiService';
import { SparklesIcon } from '../icons';
import { SUPPORTED_LANGUAGES } from '../../constants-eyu';

const EYUApp: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentStep, setCurrentStep] = useState<EYUStep>(EYUStep.DASHBOARD);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleAuthSuccess = (userData: User, token: string) => {
    setUser(userData);
    setIsAuthenticated(true);
    setCurrentStep(EYUStep.DASHBOARD);
  };

  const handleLogout = () => {
    authApi.logout();
    setUser(null);
    setIsAuthenticated(false);
    setCurrentStep(EYUStep.DASHBOARD);
    setSelectedProject(null);
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    
    // Determine which step to start at based on project state
    if (!project.knowledgeBase || project.knowledgeBase.length === 0) {
      setCurrentStep(EYUStep.KNOWLEDGE_BASE);
    } else if (!project.customerData || project.customerData.length === 0) {
      setCurrentStep(EYUStep.CUSTOMER_DATA);
    } else if (!project.marketingGoal) {
      setCurrentStep(EYUStep.STRATEGY_GOAL);
    } else if (!project.generationConfig) {
      setCurrentStep(EYUStep.GENERATION_CONFIG);
    } else {
      setCurrentStep(EYUStep.WORKSPACE);
    }
  };

  const handleCreateProject = () => {
    setShowCreateModal(true);
  };

  const handleProjectCreated = (project: Project) => {
    setShowCreateModal(false);
    setSelectedProject(project);
    setCurrentStep(EYUStep.KNOWLEDGE_BASE);
  };

  const handleBackToDashboard = () => {
    setSelectedProject(null);
    setCurrentStep(EYUStep.DASHBOARD);
  };

  const renderStepContent = () => {
    if (!selectedProject) return null;

    switch (currentStep) {
      case EYUStep.KNOWLEDGE_BASE:
        return (
          <div className="w-full max-w-7xl mx-auto p-6">
            <div className="mb-6">
              <button
                onClick={handleBackToDashboard}
                className="text-cyan-400 hover:text-cyan-300 mb-4"
              >
                ← 返回專案列表
              </button>
              <h2 className="text-3xl font-bold text-white mb-2">建立知識庫</h2>
              <p className="text-gray-400">上傳產品資料、投資報告等相關素材</p>
            </div>
            <KnowledgeBaseUploader
              projectId={selectedProject.id}
              items={selectedProject.knowledgeBase || []}
              onItemsUpdated={(items) => {
                setSelectedProject({ ...selectedProject, knowledgeBase: items });
              }}
            />
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setCurrentStep(EYUStep.CUSTOMER_DATA)}
                disabled={!selectedProject.knowledgeBase || selectedProject.knowledgeBase.length === 0}
                className="px-8 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                下一步：匯入名單
              </button>
            </div>
          </div>
        );

      case EYUStep.CUSTOMER_DATA:
        return (
          <div className="w-full max-w-7xl mx-auto p-6">
            <div className="mb-6">
              <button
                onClick={() => setCurrentStep(EYUStep.KNOWLEDGE_BASE)}
                className="text-cyan-400 hover:text-cyan-300 mb-4"
              >
                ← 上一步
              </button>
              <h2 className="text-3xl font-bold text-white mb-2">匯入客戶名單</h2>
              <p className="text-gray-400">上傳您的客戶資料 (Excel/CSV)</p>
            </div>
            <CustomerDataImporter
              projectId={selectedProject.id}
              customerData={selectedProject.customerData || []}
              onDataImported={(records, meta) => {
                setSelectedProject({ ...selectedProject, customerData: records });
              }}
            />
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setCurrentStep(EYUStep.STRATEGY_GOAL)}
                disabled={!selectedProject.customerData || selectedProject.customerData.length === 0}
                className="px-8 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                下一步：設定策略
              </button>
            </div>
          </div>
        );

      case EYUStep.STRATEGY_GOAL:
        return (
          <div className="w-full max-w-7xl mx-auto p-6">
            <div className="mb-6">
              <button
                onClick={() => setCurrentStep(EYUStep.CUSTOMER_DATA)}
                className="text-cyan-400 hover:text-cyan-300 mb-4"
              >
                ← 上一步
              </button>
              <h2 className="text-3xl font-bold text-white mb-2">設定行銷策略</h2>
              <p className="text-gray-400">讓 AI 為您推薦或自訂行銷目標</p>
            </div>
            <StrategyRecommendation
              projectId={selectedProject.id}
              currentGoal={selectedProject.marketingGoal}
              onGoalSelected={(goal) => {
                setSelectedProject({ ...selectedProject, marketingGoal: goal });
                setCurrentStep(EYUStep.GENERATION_CONFIG);
              }}
            />
          </div>
        );

      case EYUStep.GENERATION_CONFIG:
        return (
          <div className="w-full max-w-7xl mx-auto p-6">
            <div className="mb-6">
              <button
                onClick={() => setCurrentStep(EYUStep.STRATEGY_GOAL)}
                className="text-cyan-400 hover:text-cyan-300 mb-4"
              >
                ← 上一步
              </button>
              <h2 className="text-3xl font-bold text-white mb-2">生成配置</h2>
              <p className="text-gray-400">設定內容語言和長度</p>
            </div>
            <GenerationConfigPanel
              config={selectedProject.generationConfig || {
                contentLanguage: SUPPORTED_LANGUAGES[0],
                targetLanguage: SUPPORTED_LANGUAGES[0],
                duration: 3,
                wordCount: 450,
              }}
              onConfigChange={(config) => {
                setSelectedProject({ ...selectedProject, generationConfig: config });
              }}
              onContinue={() => setCurrentStep(EYUStep.WORKSPACE)}
            />
          </div>
        );

      case EYUStep.WORKSPACE:
        return (
          <div className="w-full max-w-7xl mx-auto p-6">
            <div className="mb-6">
              <button
                onClick={handleBackToDashboard}
                className="text-cyan-400 hover:text-cyan-300 mb-4"
              >
                ← 返回專案列表
              </button>
            </div>
            <WorkspaceGrid
              project={selectedProject}
              onExport={() => setCurrentStep(EYUStep.EXPORT)}
            />
          </div>
        );

      case EYUStep.EXPORT:
        return (
          <div className="w-full max-w-4xl mx-auto p-6">
            <div className="mb-6">
              <button
                onClick={() => setCurrentStep(EYUStep.WORKSPACE)}
                className="text-cyan-400 hover:text-cyan-300 mb-4"
              >
                ← 返回工作台
              </button>
              <h2 className="text-3xl font-bold text-white mb-2">匯出結果</h2>
              <p className="text-gray-400">下載您的個性化行銷內容</p>
            </div>
            <ExportPanel projectId={selectedProject.id} />
          </div>
        );

      default:
        return null;
    }
  };

  if (!isAuthenticated) {
    return <AuthForm onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="absolute inset-0 -z-10 h-full w-full bg-gray-900 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-cyan-600/30 opacity-20 blur-[100px]"></div>
      </div>

      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={handleBackToDashboard}
          >
            <SparklesIcon className="w-8 h-8 text-cyan-400" />
            <div>
              <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                EYU
              </h1>
              <p className="text-xs text-gray-400">千人千面行銷引擎</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">
              {user?.companyName} - {user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm"
            >
              登出
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto py-8">
        {currentStep === EYUStep.DASHBOARD ? (
          <ProjectDashboard
            onSelectProject={handleSelectProject}
            onCreateProject={handleCreateProject}
          />
        ) : (
          renderStepContent()
        )}
      </main>

      {/* Create Project Modal */}
      {showCreateModal && (
        <CreateProjectModal
          onClose={() => setShowCreateModal(false)}
          onProjectCreated={handleProjectCreated}
        />
      )}
    </div>
  );
};

export default EYUApp;
