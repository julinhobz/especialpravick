import React from 'react';
import { QuizStep } from '../types';

interface ProgressBarProps {
  currentStep: QuizStep;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep }) => {
  if (currentStep === 0) return null; // Don't show progress bar on Intro screen

  const totalSteps = 9;
  const percentage = Math.min(100, Math.max(0, (currentStep / totalSteps) * 100));

  return (
    <div className="w-full max-w-md mx-auto mb-8 px-4 flex flex-col items-center gap-3">
      {/* Immersive UI Step Badge */}
      <div className="bg-[#7f1d1d] text-white font-sans text-xs font-bold tracking-[0.2em] px-6 py-2 rounded-full border border-red-400/30 uppercase shadow-lg flex items-center gap-2">
        <span>Passo 0{currentStep} / 0{totalSteps}</span>
        <span className="text-red-300">❤️</span>
      </div>

      {/* Sleek bottom progress track */}
      <div className="relative w-72 sm:w-80 h-2 bg-white/10 rounded-full overflow-hidden border border-white/10 shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-rose-400 rounded-full transition-all duration-500 ease-out shadow-[0_0_12px_rgba(239,68,68,0.8)]"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
