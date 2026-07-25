import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QuizOption } from '../../types';
import { romanticAudio } from '../../utils/romanticAudio';

interface PageAnimalProps {
  onSelect: (animal: string) => void;
}

const animalOptions: QuizOption[] = [
  { id: 'cachorra', emoji: '🐶', title: 'Cachorra', subtitle: 'Leal, carinhosa e animada' },
  { id: 'gatinha', emoji: '🐱', title: 'Gatinha', subtitle: 'Manhosa, independente e cheia de dengos' },
  { id: 'leoa', emoji: '🦁', title: 'Leoa', subtitle: 'Forte, dominante e protetora' },
  { id: 'lobinha', emoji: '🐺', title: 'Lobinha', subtitle: 'Selvagem, fiel e misteriosa' },
  { id: 'passarinho_boludo', emoji: '🐦', title: 'Passarinho boludo', subtitle: 'Inusitado, icônico e com muita presença 😂💪' },
];

export const PageAnimal: React.FC<PageAnimalProps> = ({ onSelect }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [customInput, setCustomInput] = useState('');

  const handleChoose = (opt: QuizOption) => {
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
      className="glass-card rounded-[36px] sm:rounded-[48px] p-6 sm:p-10 text-center max-w-xl mx-auto my-auto relative"
    >
      <div className="text-5xl mb-2 animate-bounce">🐾</div>
      <h2 className="font-serif-romantic text-3xl sm:text-4xl text-white mb-2 font-medium leading-tight">
        Se você fosse um animal, qual seria?
      </h2>
      <p className="text-sm text-rose-200/80 mb-6 font-sans">
        Escolha o animal que representa sua energia interior ❤️
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
        {animalOptions.map((opt) => {
          const isSelected = selectedId === opt.id;
          const isBoludo = opt.id === 'passarinho_boludo';
          return (
            <motion.button
              key={opt.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleChoose(opt)}
              className={`p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 flex items-center gap-3.5 cursor-pointer relative overflow-hidden ${
                isSelected
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 border-red-400 text-white shadow-[0_10px_30px_rgba(225,29,72,0.5)] scale-105 z-10'
                  : isBoludo
                  ? 'bg-amber-950/40 hover:bg-amber-900/50 border-amber-500/40 text-amber-100 hover:border-amber-400 sm:col-span-2'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/90 hover:border-white/30'
              }`}
            >
              {isBoludo ? (
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border border-amber-400/50 shadow-md shrink-0 bg-black/20">
                  <img
                    src="https://i.im.ge/QMcO07c/download_25_.jpg"
                    alt="Passarinho Boludo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <span className="text-3xl sm:text-4xl p-2.5 bg-white/5 rounded-xl border border-white/10 filter drop-shadow shrink-0">
                  {opt.emoji}
                </span>
              )}
              <div className="flex-1">
                <h3 className="font-bold text-base sm:text-lg text-white flex items-center justify-between">
                  <span>{opt.title}</span>
                  {isBoludo && (
                    <span className="text-[10px] bg-amber-500/30 text-amber-300 border border-amber-400/40 px-2 py-0.5 rounded-full font-sans font-bold">
                      ⭐ VIP Boludo
                    </span>
                  )}
                  {isSelected && <span className="animate-ping text-red-200">❤️</span>}
                </h3>
                {opt.subtitle && (
                  <p className="text-xs text-white/70 mt-0.5 font-sans">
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
          ✍️ Ou escreva outro animal / sugestão:
        </label>
        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Digite o seu animal favorito aqui..."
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
    </motion.div>
  );
};
