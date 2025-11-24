import React, { useEffect, useState } from 'react';
import { StepProps } from '../types';
import { Brain, Eye } from 'lucide-react';

export const ReflectionStep: React.FC<StepProps> = ({ onNext, language }) => {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      onNext();
    }
  }, [countdown, onNext]);

  const t = {
    en: {
        header: "Preparation",
        title: "Stop and Think",
        desc: "Silently think about what you want to do but haven't done, and what feelings are stopping you.",
    },
    zh: {
        header: "准备",
        title: "停下来，想一想",
        desc: "默默想想自己想做但没有做的事情是什么，自己是什么样的感受阻碍了自己行动。",
    }
  }[language];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50 text-center animate-fade-in relative overflow-hidden">
        {/* Top Header */}
        <div className="absolute top-12 flex items-center space-x-2 text-purple-600 font-medium animate-pulse">
            <Eye className="w-5 h-5" />
            <span>{t.header}</span>
        </div>

        {/* Corner Countdown */}
        <div className="absolute top-6 right-6 w-10 h-10 rounded-full border-2 border-purple-200 flex items-center justify-center text-purple-600 font-bold text-sm bg-white shadow-sm">
            {countdown}s
        </div>

        <div className="max-w-md w-full flex flex-col items-center mt-[-10vh]">
            {/* Brain Icon with glow */}
            <div className="mb-12 relative">
                <div className="absolute inset-0 bg-purple-100 rounded-full filter blur-xl opacity-70 animate-pulse-slow scale-150"></div>
                <div className="relative bg-white p-8 rounded-full shadow-sm border border-purple-50">
                    <Brain className="w-20 h-20 text-purple-500" />
                </div>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-8 tracking-tight">
                {t.title}
            </h1>

            <p className="text-gray-500 text-xl leading-relaxed font-light">
                {t.desc}
            </p>
        </div>
    </div>
  );
};