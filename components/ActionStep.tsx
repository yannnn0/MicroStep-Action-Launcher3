import React, { useState, useEffect } from 'react';
import { StepProps } from '../types';
import { CheckCircle2, ArrowRight, Play, Pause, Sparkles, Coffee } from 'lucide-react';
import confetti from 'canvas-confetti';
import { getNextStep } from '../services/gemini';

export const ActionStep: React.FC<StepProps> = ({ onNext, state, updateState, userStats, updateUserStats, language }) => {
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes per task
  const [isActive, setIsActive] = useState(false);
  const [showLoopChoice, setShowLoopChoice] = useState(false);
  const [loadingNext, setLoadingNext] = useState(false);
  const [isTaskActuallyComplete, setIsTaskActuallyComplete] = useState(false);
  
  const currentTask = state.microTasks[state.currentTaskIndex] || (language === 'zh' ? "完成任务" : "Complete task");
  const currentLevel = Math.floor(state.currentTaskIndex / 5) + 1;
  const stepsInLevel = (state.currentTaskIndex % 5) + 1;
  const isLevelComplete = stepsInLevel === 5;

  const t = {
    en: {
      level: "Level",
      step: "Step",
      go: "Go! Focus only on this.",
      paused: "Timer paused. Click circle to resume.",
      running: "Running",
      pausedLabel: "Paused",
      done: "I'm Done!",
      missionAccomplished: "Mission Accomplished!",
      missionDesc: "The AI analysis suggests you've completed the core of your task. Incredible work!",
      victory: "Go to Victory Celebration",
      levelComplete: "Level Complete!",
      levelDesc: "You've crushed 5 micro-steps in a row. That's heavy lifting.",
      rest: "Rest is part of the work.",
      takeBreak: "Take a Break (Finish Session)",
      continueLevel: "No, I have energy for Level",
      stepComplete: "Step Complete!",
      momentum: "Momentum is building. Ready for the next small piece?",
      analyzing: "Analyzing...",
      nextStep: "Yes! Give me the next step",
      finish: "I'm done for now"
    },
    zh: {
      level: "关卡",
      step: "步骤",
      go: "开始！只专注于这件事。",
      paused: "计时暂停。点击圆圈继续。",
      running: "进行中",
      pausedLabel: "已暂停",
      done: "我做完了！",
      missionAccomplished: "任务达成！",
      missionDesc: "AI 分析显示你已经完成了任务的核心部分。干得漂亮！",
      victory: "前往胜利庆祝",
      levelComplete: "关卡完成！",
      levelDesc: "你连续完成了5个微任务。这可是不小的工作量。",
      rest: "休息也是工作的一部分。",
      takeBreak: "休息一下（结束会话）",
      continueLevel: "不，我还有精力挑战关卡",
      stepComplete: "步骤完成！",
      momentum: "势头正劲。准备好迎接下一小块任务了吗？",
      analyzing: "分析中...",
      nextStep: "好！给我下一个步骤",
      finish: "先做到这里"
    }
  }[language];

  // Auto-start timer when task changes or component mounts
  useEffect(() => {
    setTimeLeft(120);
    setIsActive(true);
    setIsTaskActuallyComplete(false);
  }, [currentTask]);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
      setIsActive(false);
      if (!showLoopChoice) {
          handleTaskComplete();
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, showLoopChoice]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleTaskComplete = () => {
    setIsActive(false);
    
    // Update stats
    updateUserStats({ 
      totalStepsCompleted: userStats.totalStepsCompleted + 1 
    });

    // Immediate reward
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    setShowLoopChoice(true);
  };

  const handleGenerateNext = async () => {
    setLoadingNext(true);
    
    // Get the next step based on what we've done so far
    const result = await getNextStep(state.bigTask, state.microTasks, language);
    
    if (result.isTaskComplete) {
        // AI thinks we are done
        setIsTaskActuallyComplete(true);
        setLoadingNext(false);
        // We stay in the loop choice view but show the completion UI
    } else {
        // Add next step and continue
        updateState({ 
            microTasks: [...state.microTasks, result.nextStep],
            currentTaskIndex: state.currentTaskIndex + 1 
        });
        
        // Reset for next round
        setLoadingNext(false);
        setShowLoopChoice(false);
        // Timer will auto-start via useEffect
    }
  };

  const handleFinish = () => {
    updateUserStats({ sessionsCompleted: userStats.sessionsCompleted + 1 });
    onNext(); // Go to Celebration
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 animate-fade-in bg-gradient-to-br from-indigo-50 to-white relative overflow-hidden">
      
      {/* Header Info */}
      <div className="absolute top-6 left-0 right-0 flex justify-center z-10">
        <div className="flex space-x-2">
            <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold shadow-sm">
            {t.level} {currentLevel}
            </span>
            <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold shadow-sm">
            {t.step} {stepsInLevel} / 5
            </span>
        </div>
      </div>

      {/* Main Content Area */}
      {!showLoopChoice ? (
        <div className="flex flex-col items-center w-full max-w-md animate-fade-in">
            
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4 transition-all duration-300 leading-tight animate-fade-in"
                    key={currentTask}
                >
                {currentTask}
                </h2>
                <p className="text-gray-500 text-sm">
                    {isActive ? t.go : t.paused}
                </p>
            </div>

            <div className="relative group mb-10">
                {isActive && (
                    <div className="absolute -inset-4 bg-blue-100 rounded-full animate-pulse-slow opacity-50"></div>
                )}
                <button
                    onClick={toggleTimer}
                    className={`relative w-64 h-64 rounded-full bg-white flex flex-col items-center justify-center shadow-2xl border-8 transition-all duration-300 ${
                        isActive ? 'border-blue-500 scale-105' : 'border-gray-100 hover:border-blue-200'
                    }`}
                >
                    <div className={`text-6xl font-mono font-bold mb-2 tabular-nums ${isActive ? 'text-blue-600' : 'text-gray-400'}`}>
                    {formatTime(timeLeft)}
                    </div>
                    <div className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
                        {isActive ? t.running : t.pausedLabel}
                    </div>
                    <div className="absolute bottom-8 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                        {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current" />}
                    </div>
                </button>
            </div>

            {/* Done Early Button */}
            <button
                onClick={handleTaskComplete}
                className="w-full max-w-xs bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition-all active:scale-95 flex items-center justify-center space-x-2"
            >
                <CheckCircle2 className="w-6 h-6" />
                <span>{t.done}</span>
            </button>

        </div>
      ) : (
        /* Loop Choice Overlay */
        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-indigo-100 max-w-md w-full text-center animate-fade-in z-20">
            
            {isTaskActuallyComplete ? (
                /* AI Detected Completion */
                <>
                     <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl animate-bounce">
                        🏆
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{t.missionAccomplished}</h2>
                    <p className="text-gray-600 mb-8">
                        {t.missionDesc}
                    </p>
                    <button
                        onClick={handleFinish}
                        className="w-full py-4 px-6 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl font-semibold shadow-lg flex items-center justify-center transition-all transform hover:scale-105"
                    >
                        {t.victory}
                    </button>
                </>
            ) : isLevelComplete ? (
                /* Level Complete (5 steps) */
                <>
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                        <Coffee className="w-8 h-8 text-orange-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{t.levelComplete.replace('{level}', currentLevel.toString())}</h2>
                    <p className="text-gray-600 mb-6">
                        {t.levelDesc} <br/>
                        <strong>{t.rest}</strong>
                    </p>
                    <div className="space-y-3">
                         <button
                            onClick={handleFinish}
                            className="w-full py-4 px-6 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold shadow-lg flex items-center justify-center transition-all"
                        >
                            {t.takeBreak}
                        </button>
                        <button
                            onClick={handleGenerateNext}
                            disabled={loadingNext}
                            className="w-full py-3 px-6 bg-white text-indigo-600 hover:bg-indigo-50 rounded-xl font-medium transition-colors border border-indigo-200"
                        >
                            {loadingNext && <span className="mr-2 text-sm">⏳</span>}
                            <span >
                             {t.continueLevel} {currentLevel + 1}
                            </span >
                        </button>
                    </div>
                </>
            ) : (
                /* Standard Step Complete */
                <>
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                        🎉
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{t.stepComplete}</h2>
                    <p className="text-gray-600 mb-8">
                        {t.momentum}
                    </p>

                    <div className="space-y-3">
                        <button
                            onClick={handleGenerateNext}
                            disabled={loadingNext}
                            className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-lg flex items-center justify-center transition-all group"
                        >
                            {loadingNext ? (
                                 <span className="mr-2 text-sm">⏳</span>
                            ) : (
                                <Sparkles className="w-5 h-5 mr-2 text-yellow-300" />
                            )}
                            {loadingNext ? t.analyzing : t.nextStep}
                            {!loadingNext && <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />}
                        </button>

                        <button
                            onClick={handleFinish}
                            className="w-full py-3 px-6 bg-white text-gray-500 hover:text-gray-800 hover:bg-gray-50 rounded-xl font-medium transition-colors border border-transparent hover:border-gray-200"
                        >
                            {t.finish}
                        </button>
                    </div>
                </>
            )}
        </div>
      )}
    </div>
  );
};