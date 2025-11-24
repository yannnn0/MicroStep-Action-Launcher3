import React, { useState } from 'react';
import { StepProps } from '../types';
import { Link, Play, Timer, Zap, CheckCircle2, Circle } from 'lucide-react';

export const TriggerStep: React.FC<StepProps> = ({ onNext, onBack, state, language }) => {
  const [agreed, setAgreed] = useState(false);
  const firstTask = state.microTasks.length > 0 ? state.microTasks[0] : (language === 'zh' ? '开始第一个任务' : 'start the first task');

  const t = {
    en: {
      step: "Step 3: Action Trigger",
      title: "The Launch Signal",
      desc: "We don't rely on willpower. We rely on a clear mechanical trigger to bypass hesitation.",
      ruleTitle: "The Action Protocol",
      whenLabel: "WHEN",
      whenText: "The 2-minute timer starts",
      thenLabel: "THEN",
      thenText: "I start the first step IMMEDIATELY",
      preview: "First Mission:",
      agree: "I agree to the protocol. I am ready.",
      back: "Back",
      launch: "LAUNCH MISSION"
    },
    zh: {
      step: "第三步：行动触发器",
      title: "发射信号",
      desc: "我们不依赖意志力。我们依赖一个明确的机械信号来绕过大脑的犹豫。",
      ruleTitle: "行动公约",
      whenLabel: "当",
      whenText: "2分钟倒计时开始",
      thenLabel: "就",
      thenText: "立即开始第一步行动",
      preview: "首个任务：",
      agree: "我同意此公约。我准备好了。",
      back: "返回",
      launch: "准备发射"
    }
  }[language];

  return (
    <div className="flex flex-col min-h-screen p-6 max-w-2xl mx-auto pt-20 animate-fade-in">
      <div className="flex items-center space-x-2 text-purple-600 font-medium mb-2">
        <Link className="w-5 h-5" />
        <span>{t.step}</span>
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.title}</h2>
      <p className="text-gray-600 mb-8 leading-relaxed">
        {t.desc}
      </p>

      {/* Protocol Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-purple-100 overflow-hidden mb-8 transform hover:scale-[1.01] transition-transform duration-300">
        <div className="bg-purple-50 px-6 py-4 border-b border-purple-100 flex items-center space-x-2">
            <Zap className="w-5 h-5 text-purple-600 fill-current" />
            <span className="font-bold text-purple-900 tracking-wide uppercase text-sm">{t.ruleTitle}</span>
        </div>
        
        <div className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative">
                
                {/* When */}
                <div className="flex flex-col items-center text-center flex-1 z-10">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 shadow-inner">
                        <Timer className="w-8 h-8 text-gray-600" />
                    </div>
                    <span className="text-xs font-bold text-gray-400 uppercase mb-1">{t.whenLabel}</span>
                    <span className="font-bold text-gray-800 text-lg">{t.whenText}</span>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex text-purple-300">
                    <Zap className="w-8 h-8 rotate-90" />
                </div>
                
                {/* Then */}
                <div className="flex flex-col items-center text-center flex-1 z-10">
                     <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 shadow-sm animate-pulse-slow">
                        <Play className="w-8 h-8 text-purple-600 fill-current ml-1" />
                    </div>
                    <span className="text-xs font-bold text-purple-400 uppercase mb-1">{t.thenLabel}</span>
                    <span className="font-bold text-purple-700 text-lg">{t.thenText}</span>
                </div>

                {/* Connector Line (Mobile) */}
                <div className="absolute top-8 left-0 right-0 h-0.5 bg-gray-100 md:hidden top-[2rem]" />
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-500 mb-2 font-medium uppercase tracking-wider text-center">{t.preview}</p>
                <div className="bg-gray-50 p-3 rounded-lg text-center font-medium text-gray-800 border border-gray-200">
                    {firstTask}
                </div>
            </div>
        </div>
      </div>

      {/* Agreement & Action */}
      <div className="mt-auto pt-4 pb-6 space-y-4">
        
        <button 
            onClick={() => setAgreed(!agreed)}
            className="flex items-center w-full p-4 rounded-xl border-2 transition-all duration-200 group text-left relative overflow-hidden"
            style={{
                borderColor: agreed ? '#7C3AED' : '#E5E7EB',
                backgroundColor: agreed ? '#F5F3FF' : 'white'
            }}
        >
            <div className={`mr-4 transition-colors ${agreed ? 'text-purple-600' : 'text-gray-300'}`}>
                {agreed ? <CheckCircle2 className="w-6 h-6 fill-current" /> : <Circle className="w-6 h-6" />}
            </div>
            <span className={`font-medium text-lg transition-colors ${agreed ? 'text-purple-900' : 'text-gray-500'}`}>
                {t.agree}
            </span>
            {agreed && <div className="absolute inset-0 bg-purple-500 opacity-5 pointer-events-none" />}
        </button>

        <div className="flex gap-4">
            <button onClick={onBack} className="px-6 py-4 font-medium text-gray-500 hover:text-gray-800 transition-colors">
                {t.back}
            </button>
            <button
                onClick={onNext}
                disabled={!agreed}
                className="flex-1 flex items-center justify-center px-6 py-4 text-xl font-bold text-white bg-purple-600 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700 hover:shadow-xl transform active:scale-[0.98] transition-all"
            >
                {t.launch}
                <Zap className="ml-2 w-5 h-5 fill-current animate-bounce-slow" />
            </button>
        </div>
      </div>
    </div>
  );
};