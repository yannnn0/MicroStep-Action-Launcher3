import React, { useState } from 'react';
import { StepProps } from '../types';
import { breakDownTask } from '../services/gemini';
import { Minimize2, ArrowRight, Plus, X } from 'lucide-react';

export const MinimizationStep: React.FC<StepProps> = ({ onNext, onBack, state, updateState, language }) => {
  const [loading, setLoading] = useState(false);
  const [newTaskInput, setNewTaskInput] = useState('');

  const t = {
    en: {
      step: "Step 2: Task Minimization",
      title: "Start with just ONE stone.",
      desc: "Don't plan the whole mountain. We only need the very first, 2-minute step. Once you finish it, we'll figure out the next one.",
      label: "What is the big, scary task?",
      placeholder: "e.g., Write the annual report",
      microStepTitle: "First Micro-Step",
      generateBtn: "Generate Step",
      regenerateBtn: "Regenerate Step",
      emptyState: "Click \"Generate Step\" to find the easiest way to start.",
      manualPlaceholder: "Or type a tiny step yourself...",
      back: "Back",
      next: "Next: Set Trigger"
    },
    zh: {
      step: "第二步：任务极简",
      title: "从一块小石头开始。",
      desc: "不要试图规划整座山。我们只需要最初的、2分钟能搞定的那一步。做完这步，我们再看下一步。",
      label: "那个让你害怕的大任务是什么？",
      placeholder: "例如：写年度报告",
      microStepTitle: "第一个微步骤",
      generateBtn: "生成步骤",
      regenerateBtn: "重新生成",
      emptyState: "点击“生成步骤”来找到最简单的开始方式。",
      manualPlaceholder: "或者自己输入一个小步骤...",
      back: "返回",
      next: "下一步：设置触发器"
    }
  }[language];

  const handleAISuggestion = async () => {
    if (!state.bigTask) return;
    setLoading(true);
    const microTasks = await breakDownTask(state.bigTask, language);
    updateState({ microTasks, currentTaskIndex: 0 });
    setLoading(false);
  };

  const addTask = () => {
    if (newTaskInput.trim()) {
      updateState({ microTasks: [...state.microTasks, newTaskInput.trim()] });
      setNewTaskInput('');
    }
  };

  const removeTask = (index: number) => {
    const newTasks = [...state.microTasks];
    newTasks.splice(index, 1);
    updateState({ microTasks: newTasks });
  };

  const updateTaskText = (index: number, text: string) => {
    const newTasks = [...state.microTasks];
    newTasks[index] = text;
    updateState({ microTasks: newTasks });
  };

  return (
    <div className="flex flex-col min-h-screen p-6 max-w-2xl mx-auto pt-20 animate-fade-in">
      <div className="flex items-center space-x-2 text-green-600 font-medium mb-2">
        <Minimize2 className="w-5 h-5" />
        <span>{t.step}</span>
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.title}</h2>
      <p className="text-gray-600 mb-8">
        {t.desc}
      </p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.label}
          </label>
          <input
            type="text"
            className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:ring-0 transition-colors bg-white shadow-sm"
            placeholder={t.placeholder}
            value={state.bigTask}
            onChange={(e) => updateState({ bigTask: e.target.value })}
          />
        </div>

        {state.bigTask && (
          <div className="bg-green-50 p-6 rounded-2xl border border-green-100 animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-green-900">{t.microStepTitle}</h3>
              <button
                onClick={handleAISuggestion}
                disabled={loading}
                className="text-xs text-green-700 bg-white px-3 py-1.5 rounded-full shadow-sm hover:bg-green-50 flex items-center border border-green-200 transition-all active:scale-95"
              >
                 <span className="text-xs mr-1">
                 {loading ? "⏳" : "✨"}
                  </span>
                 <span>
                  {state.microTasks.length > 0 ? t.regenerateBtn : t.generateBtn}
                 </span>
              </button>
            </div>

            <div className="space-y-3 mb-4">
              {state.microTasks.map((task, index) => (
                <div key={index} className="flex items-center bg-white p-2 rounded-lg shadow-sm border border-green-100 group">
                  <span className="text-green-300 font-bold mr-3 w-6 text-center">{index + 1}</span>
                  <input 
                    className="flex-1 outline-none text-gray-700"
                    value={task}
                    onChange={(e) => updateTaskText(index, e.target.value)}
                  />
                  <button 
                    onClick={() => removeTask(index)}
                    className="text-gray-300 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              {state.microTasks.length === 0 && !loading && (
                <div className="text-center text-gray-400 py-4 text-sm italic">
                  {t.emptyState}
                </div>
              )}
            </div>

            {state.microTasks.length === 0 && (
                <div className="flex items-center space-x-2">
                <input
                    type="text"
                    value={newTaskInput}
                    onChange={(e) => setNewTaskInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addTask()}
                    placeholder={t.manualPlaceholder}
                    className="flex-1 p-2 rounded-lg border border-green-200 focus:border-green-500 outline-none text-sm"
                />
                <button 
                    onClick={addTask}
                    className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700"
                >
                    <Plus className="w-4 h-4" />
                </button>
                </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-auto pt-8 pb-6 flex gap-4">
        <button onClick={onBack} className="px-6 py-4 font-medium text-gray-500 hover:text-gray-800">{t.back}</button>
        <button
          onClick={onNext}
          disabled={state.microTasks.length === 0}
          className="flex-1 flex items-center justify-center px-6 py-4 text-lg font-semibold text-white bg-green-600 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-700 transition-all"
        >
          {t.next}
          <ArrowRight className="ml-2 w-5 h-5" />
        </button>
      </div>
    </div>
  );
};