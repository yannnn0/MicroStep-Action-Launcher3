
import React, { useState } from 'react';
import { StepProps, SessionRecord } from '../types';
import { ArrowLeft, Calendar, Trophy, Target, Footprints, Ghost, X, CheckCircle2 } from 'lucide-react';

export const History: React.FC<StepProps> = ({ onBack, currentUser, language }) => {
  const [selectedSession, setSelectedSession] = useState<SessionRecord | null>(null);

  const t = {
    en: {
      title: "My Journey",
      back: "Back",
      totalSteps: "Total Steps",
      sessions: "Sessions",
      empty: "No records yet. Start your first action!",
      fear: "Conquered Fear",
      task: "Task",
      steps: "steps",
      completedSteps: "Completed Micro-Steps"
    },
    zh: {
      title: "我的旅程",
      back: "返回",
      totalSteps: "总计步骤",
      sessions: "完成会话",
      empty: "暂无记录。快开始你的第一次行动吧！",
      fear: "克服的恐惧",
      task: "执行任务",
      steps: "步",
      completedSteps: "已完成的微步骤"
    }
  }[language];

  const sessions = currentUser?.sessions ? [...currentUser.sessions].reverse() : [];

  return (
    <div className="min-h-screen bg-gray-50 p-6 animate-fade-in relative">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
            <button 
                onClick={onBack} 
                className="flex items-center text-gray-600 hover:text-indigo-600 transition-colors font-medium"
            >
                <ArrowLeft className="w-5 h-5 mr-1" />
                {t.back}
            </button>
            <h1 className="text-xl font-bold text-gray-900">{t.title}</h1>
            <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
                <Footprints className="w-8 h-8 text-indigo-500 mb-2" />
                <span className="text-3xl font-bold text-gray-800">{currentUser?.stats.totalStepsCompleted || 0}</span>
                <span className="text-xs text-gray-500 uppercase">{t.totalSteps}</span>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
                <Trophy className="w-8 h-8 text-yellow-500 mb-2" />
                <span className="text-3xl font-bold text-gray-800">{currentUser?.stats.sessionsCompleted || 0}</span>
                <span className="text-xs text-gray-500 uppercase">{t.sessions}</span>
            </div>
        </div>

        {/* Timeline */}
        <div className="space-y-4">
            {sessions.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                    <Ghost className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>{t.empty}</p>
                </div>
            ) : (
                sessions.map((session) => (
                    <div 
                        key={session.id} 
                        onClick={() => setSelectedSession(session)}
                        className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer active:scale-[0.99]"
                    >
                        <div className="flex justify-between items-start mb-3">
                             <div className="flex items-center text-xs text-gray-400">
                                <Calendar className="w-3 h-3 mr-1" />
                                {new Date(session.timestamp).toLocaleDateString(language === 'zh' ? 'zh-CN' : 'en-US', {
                                    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                })}
                            </div>
                            <div className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium flex items-center">
                                <Target className="w-3 h-3 mr-1" />
                                {session.stepsCompleted} {t.steps}
                            </div>
                        </div>
                        
                        <div className="mb-2">
                             <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">{t.fear}</span>
                             <div className="text-gray-900 font-medium">{session.fearName || "Unknown Fear"}</div>
                        </div>

                        <div>
                             <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">{t.task}</span>
                             <div className="text-gray-600">{session.bigTask}</div>
                        </div>
                    </div>
                ))
            )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedSession && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in backdrop-blur-sm" onClick={() => setSelectedSession(null)}>
            <div className="bg-white rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-2xl p-6 relative" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <div className="text-sm text-gray-500 mb-1">
                            {new Date(selectedSession.timestamp).toLocaleDateString(language === 'zh' ? 'zh-CN' : 'en-US', {
                                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                            })}
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 leading-tight">{selectedSession.bigTask}</h2>
                        <div className="text-red-500 bg-red-50 px-2 py-1 rounded-lg inline-flex items-center font-medium text-sm mt-2">
                            <Ghost className="w-4 h-4 mr-1.5" />
                            {selectedSession.fearName}
                        </div>
                    </div>
                    <button 
                        onClick={() => setSelectedSession(null)}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0 ml-4"
                    >
                        <X className="w-6 h-6 text-gray-500" />
                    </button>
                </div>

                <div className="border-t border-gray-100 pt-6">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        {t.completedSteps}
                    </h3>
                    <div className="space-y-4">
                        {selectedSession.microTasks && selectedSession.microTasks.length > 0 ? (
                            selectedSession.microTasks.map((task, idx) => (
                                <div key={idx} className="flex items-start group">
                                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-xs mr-3 mt-0.5 flex-shrink-0 group-hover:bg-green-200 transition-colors">
                                        {idx + 1}
                                    </div>
                                    <span className="text-gray-800 leading-relaxed">{task}</span>
                                </div>
                            ))
                        ) : (
                           // Fallback for old records without microTasks array
                           <div className="text-gray-400 italic pl-2">
                                {Array.from({length: selectedSession.stepsCompleted}).map((_, i) => (
                                     <div key={i} className="flex items-center mb-3">
                                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-bold text-xs mr-3 flex-shrink-0">
                                            {i + 1}
                                        </div>
                                        <span className="text-gray-400">{language === 'zh' ? `步骤` : `Step`}</span>
                                    </div>
                                ))}
                           </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};