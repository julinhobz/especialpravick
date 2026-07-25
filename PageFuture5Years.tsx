import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QuizOption } from '../../types';
import { romanticAudio } from '../../utils/romanticAudio';
import { DollarSign, Sparkles, X } from 'lucide-react';

interface Page2LocationProps {
  onSelect: (location: string) => void;
}

const locationOptions: QuizOption[] = [
  { id: 'restaurante', emoji: '🍝', title: 'Restaurante', subtitle: 'Jantar romântico e comidinha gostosa' },
  { id: 'cinema', emoji: '🎬', title: 'Cinema', subtitle: 'Filminho com pipoca e cafuné' },
  { id: 'praia', emoji: '🏖', title: 'Praia', subtitle: 'Caminhada à beira-mar e brisa boa' },
  { id: 'praca', emoji: '🌳', title: 'Praça', subtitle: 'Piquenique tranquilo e boas conversas' },
  { id: 'novayork', emoji: '🗽', title: 'Nova York', subtitle: 'Uma viagem internacional chique' },
  { id: 'surpresa', emoji: '🎁', title: 'Um lugar surpresa', subtitle: 'Deixa comigo que vai ser especial' },
];

export const Page2Location: React.FC<Page2LocationProps> = ({ onSelect }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showNYModal, setShowNYModal] = useState<boolean>(false);
  const [customInput, setCustomInput] = useState('');

  const handleChoose = (opt: QuizOption) => {
    if (opt.id === 'novayork') {
      romanticAudio.playPop();
      setShowNYModal(true);
      return;
    }

    setSelectedId(opt.id);
    romanticAudio.playHeartSparkle();

    setTimeout(() => {
      onSelect(opt.title);
    }, 450);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim()) {
      romanticAudio.playHeartSparkle();
      onSelect(customInput.trim());
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-[36px] sm:rounded-[48px] p-8 sm:p-10 text-center max-w-xl mx-auto my-auto relative"
    >
      <h2 className="font-serif-romantic text-3xl sm:text-4xl text-white mb-2 font-medium leading-tight">
        Onde você gostaria de ir comigo?
      </h2>
      <p className="text-sm text-white/60 mb-6 font-sans">
        Escolha o lugar perfeito para nossa saída ❤️
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
        {locationOptions.map((opt) => {
          const isSelected = selectedId === opt.id;
          return (
            <motion.button
              key={opt.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleChoose(opt)}
              className={`p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer relative ${
                opt.id === 'novayork' ? 'overflow-visible mt-2 sm:mt-0' : 'overflow-hidden'
              } ${
                isSelected
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 border-red-400 text-white shadow-[0_10px_30px_rgba(225,29,72,0.5)] scale-105'
                  : opt.id === 'novayork'
                  ? 'bg-amber-950/30 hover:bg-amber-900/40 border-amber-500/30 text-amber-100 hover:border-amber-400/60'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/90 hover:border-white/30'
              } ${opt.id === 'surpresa' ? 'sm:col-span-2' : ''}`}
            >
              {opt.id === 'novayork' && (
                <motion.div 
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }}
                  className="absolute -top-3.5 right-2 sm:right-3 bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-[0_4px_15px_rgba(225,29,72,0.7)] border border-rose-300/60 flex items-center gap-1 z-20 whitespace-nowrap"
                >
                  <span>👈 Não escolha esse! 👀</span>
                </motion.div>
              )}
              <span className="text-3xl sm:text-4xl p-2.5 bg-white/5 rounded-xl border border-white/10 filter drop-shadow shrink-0">
                {opt.emoji}
              </span>
              <div className="flex-1">
                <h3 className="font-bold text-base sm:text-lg text-white flex items-center justify-between">
                  {opt.title}
                  {opt.id === 'novayork' && (
                    <span className="text-xs bg-amber-500/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full font-sans">
                      VIP ✈️
                    </span>
                  )}
                  {isSelected && <span className="animate-ping text-red-200">❤️</span>}
                </h3>
                {opt.subtitle && (
                  <p className="text-xs text-white/60 mt-0.5 font-sans">
                    {opt.subtitle}
                  </p>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Custom Suggestion Input */}
      <div className="mt-5 pt-4 border-t border-white/10 text-left">
        <label className="block text-xs font-sans text-rose-200/90 mb-2 font-medium">
          ✍️ Ou escreva outro lugar / sugestão:
        </label>
        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Digite o seu lugar ideal aqui..."
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            className="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 focus:border-red-400/80 rounded-xl text-white placeholder-white/40 text-sm focus:outline-none transition-all"
          />
          <button
            type="submit"
            disabled={!customInput.trim()}
            className="px-4 py-2.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 disabled:opacity-40 text-white font-bold text-sm rounded-xl border border-red-400/40 shadow-md cursor-pointer transition-all shrink-0"
          >
            Confirmar ✨
          </button>
        </form>
      </div>

      {/* Funny NY Joke Modal */}
      <AnimatePresence>
        {showNYModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="glass-modal rounded-[36px] p-6 sm:p-8 max-w-md w-full text-center relative border border-amber-500/40 shadow-[0_0_50px_rgba(245,158,11,0.3)]"
            >
              <button
                onClick={() => setShowNYModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-6xl mb-4 animate-bounce">
                🗽💸😂
              </div>

              <h3 className="font-serif-romantic text-2xl sm:text-3xl text-amber-200 font-bold mb-3">
                Nova York?! 😱
              </h3>

              <div className="bg-amber-950/60 border border-amber-500/30 p-4 rounded-2xl mb-6 text-amber-100 font-sans text-base sm:text-lg leading-relaxed shadow-inner flex items-center gap-3">
                <DollarSign className="w-8 h-8 text-amber-400 shrink-0 animate-pulse" />
                <p className="font-semibold text-left">
                  Bb, tô duro pra isso kkkkk 😂💸 <br />
                  <span className="text-amber-300 font-normal text-sm">
                    Vamos em um desses outros por enquanto! ❤️
                  </span>
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setShowNYModal(false);
                  romanticAudio.playHeartSparkle();
                }}
                className="w-full py-4 bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-bold text-lg rounded-2xl border border-amber-400/40 shadow-lg cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Entendido, vamos em outro kkkk ❤️</span>
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

