import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QuizOption } from '../../types';
import { romanticAudio } from '../../utils/romanticAudio';

interface Page3PerfectDateProps {
  onSelect: (perfectDate: string) => void;
}

const perfectDateOptions: QuizOption[] = [
  { id: 'pizza', emoji: '🍕', title: 'Pedir pizza e assistir filme', subtitle: 'Aconchego, risadas e boa comida no sofá' },
  { id: 'pordosol', emoji: '🌅', title: 'Ver o pôr do sol juntos', subtitle: 'Um momento mágico no fim da tarde' },
  { id: 'chocolate', emoji: '🍫', title: 'Comer chocolate e conversar horas', subtitle: 'Doces deliciosos e papo sem fim' },
  { id: 'parque', emoji: '🎡', title: 'Ir num parque de diversões', subtitle: 'Muita diversão, algodão doce e frio na barriga' },
  { id: 'qualquer', emoji: '✨', title: 'Qualquer lugar, desde que seja com você', subtitle: 'A companhia é o que realmente importa ❤️' },
];

export const Page3PerfectDate: React.FC<Page3PerfectDateProps> = ({ onSelect }) => {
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
      className="glass-card rounded-[36px] sm:rounded-[48px] p-8 sm:p-10 text-center max-w-xl mx-auto my-auto"
    >
      <h2 className="font-serif-romantic text-3xl sm:text-4xl text-white mb-2 font-medium leading-tight">
        Qual seria nosso encontro perfeito?
      </h2>
      <p className="text-sm text-white/60 mb-6 font-sans">
        O que mais combina com a gente? ❤️
      </p>

      <div className="flex flex-col gap-3 text-left">
        {perfectDateOptions.map((opt) => {
          const isSelected = selectedId === opt.id;
          return (
            <motion.button
              key={opt.id}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleChoose(opt)}
              className={`p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer relative overflow-hidden ${
                isSelected
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 border-red-400 text-white shadow-[0_10px_30px_rgba(225,29,72,0.5)] scale-[1.02]'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/90 hover:border-white/30'
              }`}
            >
              <span className="text-3xl sm:text-4xl p-2.5 bg-white/5 rounded-xl border border-white/10 filter drop-shadow shrink-0">
                {opt.emoji}
              </span>
              <div className="flex-1">
                <h3 className="font-bold text-base sm:text-lg text-white flex items-center justify-between">
                  {opt.title}
                  {isSelected && <span className="animate-ping text-red-200">❤️</span>}
                </h3>
                {opt.subtitle && (
                  <p className="text-xs sm:text-sm text-white/60 mt-0.5 font-sans">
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
          ✍️ Ou escreva o seu encontro dos sonhos:
        </label>
        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Digite a sua ideia perfeita aqui..."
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
