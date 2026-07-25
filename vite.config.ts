import React, { useState } from 'react';
import { motion } from 'motion/react';
import { romanticAudio } from '../../utils/romanticAudio';
import { Check } from 'lucide-react';

interface PageColorProps {
  onSelect: (colorName: string) => void;
}

interface ColorOption {
  id: string;
  name: string;
  hex: string;
  textColor?: string;
  emoji?: string;
}

const color15Options: ColorOption[] = [
  { id: 'vermelho', name: 'Vermelho Paixão', hex: '#ef4444' },
  { id: 'rosa_choque', name: 'Rosa Choque', hex: '#ec4899' },
  { id: 'rosa_bebe', name: 'Rosa Bebê', hex: '#f472b6' },
  { id: 'roxo', name: 'Roxo Misterioso', hex: '#a855f7' },
  { id: 'lilas', name: 'Lilás Delicado', hex: '#c084fc' },

  { id: 'azul_turquesa', name: 'Azul Turquesa', hex: '#06b6d4' },
  { id: 'azul_bebe', name: 'Azul Bebê', hex: '#38bdf8' },
  { id: 'azul_marinho', name: 'Azul Marinho', hex: '#1e3a8a' },
  { id: 'verde_esmeralda', name: 'Verde Esmeralda', hex: '#10b981' },
  { id: 'verde_menta', name: 'Verde Menta', hex: '#34d399' },

  { id: 'amarelo', name: 'Amarelo Sol', hex: '#eab308' },
  { id: 'dourado', name: 'Dourado Luxo', hex: '#f59e0b' },
  { id: 'laranja', name: 'Laranja Pôr do Sol', hex: '#f97316' },
  { id: 'vinho', name: 'Vinho Tinto', hex: '#881337' },
  { id: 'preto_chique', name: 'Preto Básico Chique', hex: '#18181b' },
];

export const PageColor: React.FC<PageColorProps> = ({ onSelect }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [customInput, setCustomInput] = useState('');

  const handleChoose = (color: ColorOption) => {
    setSelectedId(color.id);
    romanticAudio.playHeartSparkle();

    setTimeout(() => {
      onSelect(color.name);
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
      <div className="text-5xl mb-2 animate-bounce">🎨</div>
      <h2 className="font-serif-romantic text-3xl sm:text-4xl text-white mb-2 font-medium leading-tight">
        Qual a sua cor favorita?
      </h2>
      <p className="text-sm text-rose-200/80 mb-6 font-sans">
        Selecione a sua cor preferida no card abaixo (15 opções) ❤️
      </p>

      {/* Grid containing 15 color swatches */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3 text-center">
        {color15Options.map((color) => {
          const isSelected = selectedId === color.id;
          return (
            <motion.button
              key={color.id}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleChoose(color)}
              className={`p-2 sm:p-3 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center gap-2 cursor-pointer relative overflow-hidden group ${
                isSelected
                  ? 'border-white shadow-[0_0_20px_rgba(255,255,255,0.6)] scale-105 z-10'
                  : 'border-white/15 hover:border-white/40 bg-white/5'
              }`}
            >
              {/* Color Swatch Circle */}
              <div
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-lg border-2 border-white/30 flex items-center justify-center transition-transform group-hover:scale-110"
                style={{ backgroundColor: color.hex }}
              >
                {isSelected && <Check className="w-6 h-6 text-white filter drop-shadow-md stroke-[3]" />}
              </div>

              {/* Color Name Label */}
              <span className="text-[11px] sm:text-xs font-sans font-bold text-white/90 leading-tight line-clamp-1">
                {color.name.split(' ')[0]}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Custom Suggestion Input */}
      <div className="mt-5 pt-4 border-t border-white/10 text-left">
        <label className="block text-xs font-sans text-rose-200/90 mb-2 font-medium">
          ✍️ Ou escreva outra cor / sugestão:
        </label>
        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Digite a sua cor favorita aqui..."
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
