import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { romanticAudio } from '../../utils/romanticAudio';

interface IntroScreenProps {
  onStart: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onStart }) => {
  const handleClick = () => {
    romanticAudio.playHeartSparkle();
    onStart();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="glass-card rounded-[36px] sm:rounded-[48px] p-8 sm:p-12 text-center max-w-lg mx-auto relative overflow-hidden my-auto"
    >
      {/* Decorative inner glow */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Rose Icon */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
        className="text-7xl sm:text-8xl mb-6 inline-block filter drop-shadow-[0_10px_25px_rgba(239,68,68,0.8)] cursor-pointer"
        onClick={handleClick}
      >
        🌹
      </motion.div>

      {/* Author Highlight Badge */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-rose-500/25 to-red-500/20 border border-amber-400/60 text-amber-200 text-sm sm:text-base font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)] mb-4"
      >
        <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
        <span>Feito por <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-rose-200 bg-clip-text text-transparent font-extrabold text-base sm:text-lg drop-shadow">Julinho BZ</span> ✨</span>
      </motion.div>

      {/* Main Title */}
      <h1 className="font-serif-romantic text-3xl sm:text-5xl text-white font-medium mb-4 leading-tight">
        Uma perguntinha <span className="italic text-red-300 underline decoration-red-500/50 underline-offset-8">especial</span>...
      </h1>

      {/* Subtitle */}
      <p className="font-sans text-white/90 text-base sm:text-lg mb-8 tracking-wide font-medium">
        <span className="font-bold text-amber-300 underline decoration-amber-400/40">Julinho BZ</span> preparou um quiz exclusivo para você <Heart className="w-5 h-5 text-red-500 fill-red-500 inline-block align-middle ml-1 animate-pulse" />
      </p>

      {/* Big Start Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className="w-full py-5 px-10 bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold text-xl rounded-3xl shadow-[0_10px_30px_rgba(225,29,72,0.4)] hover:shadow-[0_15px_40px_rgba(225,29,72,0.7)] border border-red-400/40 transition-all duration-300 flex items-center justify-center gap-3 mx-auto group cursor-pointer"
      >
        <span>Começar</span>
        <Sparkles className="w-6 h-6 text-red-200 group-hover:rotate-180 transition-transform duration-500" />
      </motion.button>
      
      <div className="mt-8 text-rose-200/80 text-xs sm:text-sm font-sans tracking-widest uppercase font-bold flex items-center justify-center gap-1.5">
        <span>Preparado por</span>
        <span className="text-amber-300 font-extrabold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-400/40">Julinho BZ</span>
        <span>com todo carinho ❤️</span>
      </div>
    </motion.div>
  );
};
