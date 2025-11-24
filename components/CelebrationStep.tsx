
import React, { useEffect } from 'react';
import { StepProps } from '../types';
import { RotateCcw, Trophy, Target } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CelebrationStep: React.FC<StepProps> = ({ state, onNext, userStats, language }) => {
  
  const t = {
    en: {
      victory: "Victory!",
      desc: "You faced",
      desc2: "and started",
      celebrateNow: "Celebrate Now!",
      list1: "✅ Give yourself a high-five.",
      list2: "✅ Take a sip of your favorite drink.",
      list3: "✅ Say out loud: \"I am an action taker.\"",
      totalSteps: "Total Steps",
      sessionsWon: "Sessions Won",
      quote: "The opposite of perfect isn't failure. It's",
      done: "Done",
      startAgain: "Save & Start Another Action"
    },
    zh: {
      victory: "胜利！",
      desc: "你直面了",
      desc2: "并开始了",
      celebrateNow: "立刻庆祝！",
      list1: "✅ 给自己一个击掌。",
      list2: "✅ 喝一口你喜欢的饮料。",
      list3: "✅ 大声说：“我是行动派。”",
      totalSteps: "总计步骤",
      sessionsWon: "胜利会话",
      quote: "完美的对立面不是失败，而是",
      done: "完成",
      startAgain: "保存并开始新的行动"
    }
  }[language];

  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const handleRestart = () => {
    // onNext maps to saveSession in App.tsx
    onNext(); 
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fade-in bg-white">
      <div className="text-6xl mb-6 animate-bounce-slow">🎉</div>
      
      <h1 className="text-4xl font-bold text-gray-900 mb-4">{t.victory}</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-lg">
        {t.desc} <strong>{state.fearName}</strong> {t.desc2} <strong>{state.microTasks[0]}</strong>.
      </p>

      <div className="bg-indigo-50 p-6 rounded-2xl max-w-md w-full mb-8 border border-indigo-100">
        <h3 className="font-semibold text-indigo-900 mb-2">{t.celebrateNow}</h3>
        <ul className="text-left text-indigo-800 space-y-2 text-sm">
            <li>{t.list1}</li>
            <li>{t.list2}</li>
            <li>{t.list3}</li>
        </ul>
      </div>

      {/* User Stats Display */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-md mb-12">
        <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm flex flex-col items-center">
            <Trophy className="w-8 h-8 text-yellow-500 mb-2" />
            <span className="text-2xl font-bold text-gray-800">{userStats.totalStepsCompleted}</span>
            <span className="text-xs text-gray-500 uppercase tracking-wide">{t.totalSteps}</span>
        </div>
        <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm flex flex-col items-center">
            <Target className="w-8 h-8 text-red-500 mb-2" />
            <span className="text-2xl font-bold text-gray-800">{userStats.sessionsCompleted}</span>
            <span className="text-xs text-gray-500 uppercase tracking-wide">{t.sessionsWon}</span>
        </div>
      </div>

      <p className="text-lg font-serif italic text-gray-500 mb-12">
        "{t.quote} <strong>{t.done}</strong>."
      </p>

      <button
        onClick={handleRestart}
        className="flex items-center px-6 py-3 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        {t.startAgain}
      </button>
    </div>
  );
};
