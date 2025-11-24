
import React from 'react';
import { AppStep } from '../types';

interface ProgressBarProps {
  currentStep: AppStep;
}

const stepsOrder = [
  AppStep.WELCOME,
  AppStep.REFLECTION,
  AppStep.DEFUSION,
  AppStep.MINIMIZATION,
  AppStep.TRIGGER,
  AppStep.ACTION,
  AppStep.CELEBRATION,
];

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep }) => {
  // Hide on Login, History, and Reflection pages (clean view)
  if (currentStep === AppStep.LOGIN || currentStep === AppStep.HISTORY || currentStep === AppStep.REFLECTION) return null;

  const currentIndex = stepsOrder.indexOf(currentStep);
  // If not found (e.g. login), progress is 0. 
  // We offset by existing steps logic.
  
  // Calculate progress based on steps that actually show progress
  // Let's treat Defusion as step 1.
  const visibleSteps = [AppStep.DEFUSION, AppStep.MINIMIZATION, AppStep.TRIGGER, AppStep.ACTION, AppStep.CELEBRATION];
  const visibleIndex = visibleSteps.indexOf(currentStep);
  
  if (visibleIndex === -1 && currentStep !== AppStep.WELCOME) return null;
  
  const progress = visibleIndex >= 0 
    ? ((visibleIndex) / (visibleSteps.length - 1)) * 100 
    : 0;

  if (currentStep === AppStep.WELCOME) return null;

  return (
    <div className="w-full bg-gray-200 h-1.5 fixed top-0 left-0 z-50">
      <div 
        className="bg-indigo-600 h-1.5 transition-all duration-500 ease-out" 
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};