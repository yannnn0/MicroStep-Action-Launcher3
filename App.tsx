console.log("ENV KEY:", import.meta.env.VITE_GEMINI_API_KEY);
//            A P T

import React, { useState, useEffect } from 'react';
import { AppStep, WorkflowState, UserData, Language, SessionRecord, UserStats } from './types';
import { ProgressBar } from './components/ProgressBar';
import { Welcome } from './components/Welcome';
import { ReflectionStep } from './components/ReflectionStep';
import { DefusionStep } from './components/DefusionStep';
import { MinimizationStep } from './components/MinimizationStep';
import { TriggerStep } from './components/TriggerStep';
import { ActionStep } from './components/ActionStep';
import { CelebrationStep } from './components/CelebrationStep';
import { Login } from './components/Login';
import { History } from './components/History';

// 生成 sessionId 的小工具函数，兼容不支持 crypto.randomUUID 的浏览器
function generateSessionId() {
  // 新一点的浏览器
  if (typeof window !== 'undefined' && window.crypto && 'randomUUID' in window.crypto) {
    return window.crypto.randomUUID();
  }

  // 旧浏览器：用时间戳 + 随机数凑一个
  return (
    Math.random().toString(36).slice(2) +
    '-' +
    Date.now().toString(36)
  );
}

const initialState: WorkflowState = {
  fear: '',
  fearName: '',
  bigTask: '',
  microTasks: [], 
  currentTaskIndex: 0,
  triggerContext: '',
};

const STORAGE_KEY_USERS = 'microstep_users_db_v1';
const STORAGE_KEY_CURRENT_USER = 'microstep_current_user_id_v1';
const STORAGE_KEY_STATE = 'microstep_state_v1';
const STORAGE_KEY_STEP = 'microstep_step_v1';
const STORAGE_KEY_LANG = 'microstep_lang_v1';

const App: React.FC = () => {
  // --- Language State ---
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const savedLang = localStorage.getItem(STORAGE_KEY_LANG);
      return (savedLang as Language) || 'zh';
    }
    return 'zh';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LANG, language);
  }, [language]);

  // --- User Database State ---
  const [users, setUsers] = useState<Record<string, UserData>>(() => {
    if (typeof window !== 'undefined') {
      const savedUsers = localStorage.getItem(STORAGE_KEY_USERS);
      return savedUsers ? JSON.parse(savedUsers) : {};
    }
    return {};
  });

  const [currentUser, setCurrentUser] = useState<UserData | null>(null);

  // --- Workflow State ---
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.LOGIN);
  
  const [workflowState, setWorkflowState] = useState<WorkflowState>(() => {
    if (typeof window !== 'undefined') {
      const savedState = localStorage.getItem(STORAGE_KEY_STATE);
      try {
        return savedState ? { ...initialState, ...JSON.parse(savedState) } : initialState;
      } catch (e) {
        return initialState;
      }
    }
    return initialState;
  });

  // --- Initialization ---
  useEffect(() => {
    // Check if a user was previously logged in
    const savedUsername = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
    if (savedUsername && users[savedUsername]) {
      setCurrentUser(users[savedUsername]);
      // If there was a workflow in progress, restore step, otherwise Welcome
      const savedStep = localStorage.getItem(STORAGE_KEY_STEP) as AppStep;
      if (savedStep && savedStep !== AppStep.LOGIN && savedStep !== AppStep.HISTORY) {
        setCurrentStep(savedStep);
      } else {
        setCurrentStep(AppStep.WELCOME);
      }
    } else {
      setCurrentStep(AppStep.LOGIN);
    }
  }, []); // Run once on mount

  // --- Persistence ---
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY_CURRENT_USER, currentUser.username);
    } else {
      localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_STEP, currentStep);
  }, [currentStep]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(workflowState));
  }, [workflowState]);

  // --- User Actions ---
  const handleLogin = (username: string) => {
    let user = users[username];
    if (!user) {
      // Register new user
      user = {
        username,
        createdAt: Date.now(),
        stats: { totalStepsCompleted: 0, sessionsCompleted: 0 },
        sessions: []
      };
      setUsers(prev => ({ ...prev, [username]: user }));
    }
    setCurrentUser(user);
    setCurrentStep(AppStep.WELCOME);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentStep(AppStep.LOGIN);
    setWorkflowState(initialState);
    localStorage.removeItem(STORAGE_KEY_STATE);
    localStorage.removeItem(STORAGE_KEY_STEP);
  };

  const saveSession = () => {
    if (!currentUser) return;

    const newSession: SessionRecord = {
      id: generateSessionId(),            // ✅ 使用兼容函数
      timestamp: Date.now(),
      fearName: workflowState.fearName,
      fearDescription: workflowState.fear,
      bigTask: workflowState.bigTask,
      stepsCompleted: workflowState.microTasks.length,
      microTasks: [...workflowState.microTasks]
    };

    const updatedUser: UserData = {
      ...currentUser,
      stats: {
        totalStepsCompleted: currentUser.stats.totalStepsCompleted + workflowState.microTasks.length,
        sessionsCompleted: currentUser.stats.sessionsCompleted + 1
      },
      sessions: [...currentUser.sessions, newSession]
    };

    // Update both Users DB and Current User State
    setUsers(prev => ({ ...prev, [updatedUser.username]: updatedUser }));
    setCurrentUser(updatedUser);
    
    // Reset workflow
    resetWorkflow();
  };

  const resetWorkflow = () => {
    setWorkflowState(initialState);
    setCurrentStep(AppStep.WELCOME);
    window.scrollTo(0, 0);
  };

  const updateState = (updates: Partial<WorkflowState>) => {
    setWorkflowState(prev => ({ ...prev, ...updates }));
  };

  // Dummy prop for step components to update stats temporarily (visual only in ActionStep now)
  // Real persistence happens in saveSession
  const updateUserStats = (_stats: Partial<UserStats>) => { 
    // No-op: 全局统计在 saveSession 里真正更新
  };

  // --- Navigation ---
  const nextStep = () => {
    switch (currentStep) {
      case AppStep.WELCOME: setCurrentStep(AppStep.REFLECTION); break;
      case AppStep.REFLECTION: setCurrentStep(AppStep.DEFUSION); break;
      case AppStep.DEFUSION: setCurrentStep(AppStep.MINIMIZATION); break;
      case AppStep.MINIMIZATION: setCurrentStep(AppStep.TRIGGER); break;
      case AppStep.TRIGGER: setCurrentStep(AppStep.ACTION); break;
      case AppStep.ACTION: setCurrentStep(AppStep.CELEBRATION); break;
      default: break;
    }
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    switch (currentStep) {
      case AppStep.DEFUSION: setCurrentStep(AppStep.WELCOME); break;
      case AppStep.MINIMIZATION: setCurrentStep(AppStep.DEFUSION); break;
      case AppStep.TRIGGER: setCurrentStep(AppStep.MINIMIZATION); break;
      case AppStep.ACTION: setCurrentStep(AppStep.TRIGGER); break;
      case AppStep.HISTORY: setCurrentStep(AppStep.WELCOME); break;
      default: break;
    }
    window.scrollTo(0, 0);
  };

  const commonProps = {
    state: workflowState,
    updateState,
    currentUser,
    userStats: currentUser?.stats || { totalStepsCompleted: 0, sessionsCompleted: 0 },
    updateUserStats,
    language,
    setLanguage,
    login: handleLogin,
    logout: handleLogout,
    saveSession,
    goToHistory: () => setCurrentStep(AppStep.HISTORY),
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased selection:bg-indigo-100 selection:text-indigo-800">
      <ProgressBar currentStep={currentStep} />
      
      <main className="relative">
        {currentStep === AppStep.LOGIN && (
          <Login onNext={() => {}} {...commonProps} />
        )}
        {currentStep === AppStep.WELCOME && (
          <Welcome onNext={nextStep} {...commonProps} />
        )}
        {currentStep === AppStep.HISTORY && (
          <History onNext={() => {}} onBack={() => setCurrentStep(AppStep.WELCOME)} {...commonProps} />
        )}
        {currentStep === AppStep.REFLECTION && (
          <ReflectionStep onNext={nextStep} {...commonProps} />
        )}
        {currentStep === AppStep.DEFUSION && (
          <DefusionStep onNext={nextStep} {...commonProps} />
        )}
        {currentStep === AppStep.MINIMIZATION && (
          <MinimizationStep onNext={nextStep} onBack={prevStep} {...commonProps} />
        )}
        {currentStep === AppStep.TRIGGER && (
          <TriggerStep onNext={nextStep} onBack={prevStep} {...commonProps} />
        )}
        {currentStep === AppStep.ACTION && (
          <ActionStep onNext={nextStep} onBack={prevStep} {...commonProps} />
        )}
        {currentStep === AppStep.CELEBRATION && (
          <CelebrationStep onNext={saveSession} {...commonProps} />
        )}
      </main>
    </div>
  );
};

export default App;
