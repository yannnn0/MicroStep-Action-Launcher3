
import React, { useState } from 'react';
import { StepProps } from '../types';
import { Zap, ArrowRight, Globe, User } from 'lucide-react';

export const Login: React.FC<StepProps> = ({ login, language, setLanguage }) => {
  const [username, setUsername] = useState('');

  const t = {
    en: {
      welcome: "Welcome to MicroStep",
      subtitle: "Your personal action launcher.",
      label: "Who are you?",
      placeholder: "Enter your name",
      btn: "Start Journey",
      langBtn: "中文",
      privacy: "Your data is stored locally on this device."
    },
    zh: {
      welcome: "欢迎来到 MicroStep",
      subtitle: "你的个人行动启动器。",
      label: "你是谁？",
      placeholder: "输入你的名字",
      btn: "开始旅程",
      langBtn: "English",
      privacy: "您的数据仅存储在本地设备上。"
    }
  }[language];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      login(username.trim());
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
      <div className="absolute top-6 right-6">
        <button 
          onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}
          className="flex items-center space-x-2 px-3 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <Globe className="w-4 h-4" />
          <span>{t.langBtn}</span>
        </button>
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="bg-indigo-100 p-4 rounded-full">
            <Zap className="w-10 h-10 text-indigo-600" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">{t.welcome}</h1>
        <p className="text-center text-gray-500 mb-8">{t.subtitle}</p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.label}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                placeholder={t.placeholder}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!username.trim()}
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {t.btn}
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-400">
          🔒 {t.privacy}
        </p>
      </div>
    </div>
  );
};
