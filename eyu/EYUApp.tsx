import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProjectConfig from './components/ProjectConfig';
import GenerationWorkspace from './components/GenerationWorkspace';
import LanguageSelector from './components/LanguageSelector';
import { EYUStep } from './types';
import type { Project, User, GenerationConfig } from './types';

const EYUApp: React.FC = () => {
  const [step, setStep] = useState<EYUStep>(EYUStep.LOGIN);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [generationConfig, setGenerationConfig] = useState<GenerationConfig | null>(null);

  useEffect(() => {
    // 检查本地存储的登录状态
    const savedToken = localStorage.getItem('eyu_token');
    const savedUser = localStorage.getItem('eyu_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      setStep(EYUStep.DASHBOARD);
    }
  }, []);

  const handleLogin = (loggedInUser: User, authToken: string) => {
    setUser(loggedInUser);
    setToken(authToken);
    localStorage.setItem('eyu_token', authToken);
    localStorage.setItem('eyu_user', JSON.stringify(loggedInUser));
    setStep(EYUStep.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('eyu_token');
    localStorage.removeItem('eyu_user');
    setStep(EYUStep.LOGIN);
    setCurrentProject(null);
    setGenerationConfig(null);
  };

  const handleSelectProject = (project: Project) => {
    setCurrentProject(project);
    setStep(EYUStep.PROJECT_CONFIG);
  };

  const handleConfigComplete = (config: GenerationConfig) => {
    setGenerationConfig(config);
    setStep(EYUStep.GENERATION);
  };

  const handleBackToDashboard = () => {
    setStep(EYUStep.DASHBOARD);
    setCurrentProject(null);
    setGenerationConfig(null);
  };

  const handleBackToConfig = () => {
    setStep(EYUStep.PROJECT_CONFIG);
    setGenerationConfig(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="absolute inset-0 -z-10 h-full w-full bg-gray-900 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-600/30 opacity-20 blur-[100px]"></div>
      </div>

      {user && step !== EYUStep.LOGIN && (
        <header className="py-4 px-6 border-b border-gray-700 bg-gray-900/80 backdrop-blur-sm">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
              EYU 千人千面引擎
            </h1>
            <div className="flex items-center gap-4">
              <LanguageSelector />
              <span className="text-gray-300 text-sm">{user.name}</span>
              {user.company && <span className="text-gray-500 text-sm">{user.company}</span>}
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm"
              >
                登出
              </button>
            </div>
          </div>
        </header>
      )}

      <main className="container mx-auto px-4 py-8">
        {step === EYUStep.LOGIN && <Login onLogin={handleLogin} />}
        {step === EYUStep.DASHBOARD && (
          <Dashboard
            onSelectProject={handleSelectProject}
            onCreateProject={() => {}}
          />
        )}
        {step === EYUStep.PROJECT_CONFIG && currentProject && (
          <ProjectConfig
            project={currentProject}
            onConfigComplete={handleConfigComplete}
            onBack={handleBackToDashboard}
          />
        )}
        {step === EYUStep.GENERATION && currentProject && generationConfig && (
          <GenerationWorkspace
            project={currentProject}
            config={generationConfig}
            onBack={handleBackToConfig}
          />
        )}
      </main>
    </div>
  );
};

export default EYUApp;
