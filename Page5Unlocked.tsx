import React from 'react';
import { Volume2, VolumeX, Heart, Sparkles } from 'lucide-react';
import { romanticAudio } from '../utils/romanticAudio';

interface HeaderBarProps {
  heartCount: number;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  heartCount,
  isMusicPlaying,
  onToggleMusic,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-2 sm:px-8 py-2 sm:py-4 flex items-center justify-between max-w-5xl mx-auto w-full backdrop-blur-md bg-black/20 sm:bg-transparent">
      {/* Title / Badge */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 glass-hud px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg">
        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 animate-spin shrink-0" style={{ animationDuration: '6s' }} />
        <span className="font-serif-romantic text-xs sm:text-xl text-white font-medium tracking-wide whitespace-nowrap">
          Para Vick
        </span>
        <span className="text-[9px] sm:text-xs bg-gradient-to-r from-amber-500/30 via-red-600/50 to-rose-600/50 text-amber-200 px-1.5 sm:px-2.5 py-0.5 rounded-full border border-amber-400/50 font-sans font-extrabold tracking-wide flex items-center gap-0.5 sm:gap-1 shadow-[0_0_10px_rgba(245,158,11,0.3)] whitespace-nowrap">
          by <span className="text-amber-300 font-black">Julinho BZ</span> ❤️
        </span>
      </div>

      {/* Controls: Heart Counter & Music Toggle */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Music Button */}
        <button
          onClick={() => {
            romanticAudio.playPop();
            onToggleMusic();
          }}
          className={`flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
            isMusicPlaying
              ? 'bg-gradient-to-r from-red-600 to-rose-600 border border-red-400 text-white shadow-[0_0_20px_rgba(239,68,68,0.6)]'
              : 'glass-hud text-white/80 hover:text-white hover:border-white/30'
          }`}
          title={isMusicPlaying ? 'Desativar música romântica' : 'Ativar música romântica'}
        >
          {isMusicPlaying ? (
            <>
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white animate-pulse" />
              <span className="hidden xs:inline">Música:</span>
              <span>ON</span>
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-rose-200 rounded-full shadow-[0_0_8px_#fff]"></div>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-300" />
              <span className="hidden xs:inline">Música:</span>
              <span>OFF</span>
            </>
          )}
        </button>

        {/* Heart Counter */}
        <div className="flex items-center gap-1 sm:gap-2 glass-hud px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg text-white font-sans text-[11px] sm:text-sm">
          <span className="text-white/80 hidden sm:inline">Corações:</span>
          <span className="text-red-400 font-bold text-sm sm:text-base font-mono">{heartCount}</span>
          <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 fill-red-500 animate-bounce" />
        </div>
      </div>
    </header>
  );
};
