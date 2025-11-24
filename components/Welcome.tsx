
import React from 'react';
import { StepProps } from '../types';
import { ArrowRight, Zap, Globe, History, LogOut, User } from 'lucide-react';

export const Welcome: React.FC<StepProps> = ({ onNext, language, setLanguage, currentUser, goToHistory, logout }) => {
  
  const t = {
    en: {
      hi: "Hi,",
      title: "MicroStep",
      subtitle: "The Action Launcher",
      desc: "\"Action paralysis\" often comes from a fear of failure or a need for perfection.",
      desc2: "We use a scientific method combining Cognitive Behavioral Therapy and Tiny Habits to help you bypass judgment and just start.",
      card1Title: "Name the Fear",
      card1Desc: "Detach yourself from the anxiety.",
      card2Title: "Make it Tiny",
      card2Desc: "Shrink the task until it's impossible to fail.",
      button: "Start Rescue Mode",
      history: "My History",
      logout: "Logout"
    },
    zh: {
      hi: "你好，",
      title: "微步 MicroStep",
      subtitle: "行动启动器",
      desc: "“行动瘫痪”往往源于对失败的恐惧或对完美的执念。",
      desc2: "我们利用认知行为疗法（CBT）和微习惯（Tiny Habits）的科学方法，帮助你绕过大脑的评判机制，立即开始。",
      card1Title: "给恐惧命名",
      card1Desc: "将自己与焦虑情绪分离。",
      card2Title: "极简拆解",
      card2Desc: "将任务缩小到绝对不可能失败的程度。",
      button: "开启拯救模式",
      history: "我的记录",
      logout: "登出"
    }
  }[language];

  return (
    <div className="relative flex flex-col items-center min-h-screen p-6 text-center animate-fade-in max-w-2xl mx-auto">
      
      {/* Top Bar */}
      <div className="w-full flex justify-between items-center mb-8 pt-2">
        <div className="flex items-center space-x-2 text-gray-700 font-medium">
            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                <User className="w-4 h-4" />
            </div>
            <span>{t.hi} {currentUser?.username}</span>
        </div>
        
        <div className="flex items-center space-x-2">
            <button 
                onClick={goToHistory}
                className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                title={t.history}
            >
                <History className="w-5 h-5" />
            </button>
            <button 
                onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
                className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
            >
                <Globe className="w-5 h-5" />
            </button>
             <button 
                onClick={logout}
                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                title={t.logout}
            >
                <LogOut className="w-5 h-5" />
            </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <div className="bg-indigo-100 p-4 rounded-full mb-6">
            <Zap className="w-10 h-10 text-indigo-600" />
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            {t.title}
            <span className="block text-xl font-medium text-gray-500 mt-2">{t.subtitle}</span>
        </h1>
        
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            {t.desc}
            <br/><br/>
            {language === 'en' ? (
                <>We use a scientific method combining <strong>Cognitive Behavioral Therapy</strong> and <strong>Tiny Habits</strong> to help you bypass judgment and just start.</>
            ) : (
                <>我们利用 <strong>认知行为疗法</strong> 和 <strong>微习惯</strong> 的科学方法，帮助你绕过大脑的评判机制，立即开始。</>
            )}
        </p>

        <div className="grid gap-4 w-full max-w-md mb-10 text-left">
            <div className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="bg-blue-100 p-2 rounded-lg"><span className="text-xl">🤡</span></div>
            <div>
                <h3 className="font-semibold text-gray-800">{t.card1Title}</h3>
                <p className="text-sm text-gray-500">{t.card1Desc}</p>
            </div>
            </div>
            <div className="flex items-start space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="bg-green-100 p-2 rounded-lg"><span className="text-xl">🤏</span></div>
            <div>
                <h3 className="font-semibold text-gray-800">{t.card2Title}</h3>
                <p className="text-sm text-gray-500">{t.card2Desc}</p>
            </div>
            </div>
        </div>

        <button
            onClick={onNext}
            className="group relative inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-white bg-indigo-600 rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all w-full max-w-xs"
        >
            {t.button}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
