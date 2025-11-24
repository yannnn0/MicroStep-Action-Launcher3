
export enum AppStep {
  LOGIN = 'LOGIN',
  WELCOME = 'WELCOME',
  REFLECTION = 'REFLECTION',
  DEFUSION = 'DEFUSION',
  MINIMIZATION = 'MINIMIZATION',
  TRIGGER = 'TRIGGER',
  ACTION = 'ACTION',
  CELEBRATION = 'CELEBRATION',
  HISTORY = 'HISTORY',
}

export type Language = 'en' | 'zh';

export interface UserStats {
  totalStepsCompleted: number;
  sessionsCompleted: number;
}

export interface SessionRecord {
  id: string;
  timestamp: number;
  fearName: string;
  fearDescription?: string;
  bigTask: string;
  stepsCompleted: number;
  microTasks: string[];
}

export interface UserData {
  username: string;
  createdAt: number;
  stats: UserStats;
  sessions: SessionRecord[];
}

export interface WorkflowState {
  fear: string;
  fearName: string;
  bigTask: string;
  microTasks: string[]; 
  currentTaskIndex: number; 
  triggerContext: string;
}

export interface StepProps {
  onNext: () => void;
  onBack?: () => void;
  state: WorkflowState;
  updateState: (updates: Partial<WorkflowState>) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  
  // User & DB specific props
  currentUser: UserData | null;
  userStats?: UserStats;
  updateUserStats?: (stats: Partial<UserStats>) => void;
  login: (username: string) => void;
  logout: () => void;
  saveSession: () => void; // Called to persist current session to history
  goToHistory: () => void;
}