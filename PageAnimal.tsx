import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, HelpCircle } from 'lucide-react';
import { romanticAudio } from '../../utils/romanticAudio';

interface Page1ConsentProps {
  onAccept: () => void;
}

export const Page1Consent: React.FC<Page1ConsentProps> = ({ onAccept }) => {
  const [escapeCount, setEscapeCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Position & velocity in px relative to containerRef (DVD Bounce mode)
  const posRef = useRef({ x: 220, y: 320 });
  const velRef = useRef({ vx: 1.4, vy: 1.1 });
  const [renderPos, setRenderPos] = useState({ x: 220, y: 320 });

  // DVD Bounce Animation Loop inside container
  useEffect(() => {
    let animId: number;

    const updateDVD = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const btnW = btnRef.current?.offsetWidth || 110;
        const btnH = btnRef.current?.offsetHeight || 50;
        const padding = 16;

        const minX = padding;
        const maxX = Math.max(minX + 10, rect.width - btnW - padding);
        const minY = padding;
        const maxY = Math.max(minY + 10, rect.height - btnH - padding);

        let nx = posRef.current.x + velRef.current.vx;
        let ny = posRef.current.y + velRef.current.vy;

        // Bounce off left / right walls
        if (nx <= minX) {
          nx = minX;
          velRef.current.vx = Math.abs(velRef.current.vx);
        } else if (nx >= maxX) {
          nx = maxX;
          velRef.current.vx = -Math.abs(velRef.current.vx);
        }

        // Bounce off top / bottom walls
        if (ny <= minY) {
          ny = minY;
          velRef.current.vy = Math.abs(velRef.current.vy);
        } else if (ny >= maxY) {
          ny = maxY;
          velRef.current.vy = -Math.abs(velRef.current.vy);
        }

        posRef.current = { x: nx, y: ny };
        setRenderPos({ x: nx, y: ny });
      }

      animId = requestAnimationFrame(updateDVD);
    };

    animId = requestAnimationFrame(updateDVD);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Flee when cursor gets close, touched, or hovered
  const fleeNoButton = (e?: React.SyntheticEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }

    romanticAudio.playFleeSwoosh();
    setEscapeCount((prev) => prev + 1);

    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const btnW = btnRef.current?.offsetWidth || 110;
    const btnH = btnRef.current?.offsetHeight || 50;
    const padding = 16;

    const minX = padding;
    const maxX = Math.max(minX + 10, rect.width - btnW - padding);
    const minY = padding;
    const maxY = Math.max(minY + 10, rect.height - btnH - padding);

    // Boost DVD bouncing speed and randomize angle
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.2 + Math.random() * 1.5;
    velRef.current = {
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
    };

    // Teleport to a safe new spot inside card
    let newX = Math.random() * (maxX - minX) + minX;
    let newY = Math.random() * (maxY - minY) + minY;

    if (Math.abs(newX - posRef.current.x) < 90) {
      newX = minX + ((posRef.current.x + 140) % (maxX - minX));
    }
    if (Math.abs(newY - posRef.current.y) < 70) {
      newY = minY + ((posRef.current.y + 110) % (maxY - minY));
    }

    const clampedX = Math.min(maxX, Math.max(minX, newX));
    const clampedY = Math.min(maxY, Math.max(minY, newY));

    posRef.current = { x: clampedX, y: clampedY };
    setRenderPos({ x: clampedX, y: clampedY });
  };

  // Mouse proximity detector so it flees before you even click
  const handleContainerMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const btnW = btnRef.current?.offsetWidth || 110;
    const btnH = btnRef.current?.offsetHeight || 50;

    const btnCenterX = posRef.current.x + btnW / 2;
    const btnCenterY = posRef.current.y + btnH / 2;

    const dist = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

    if (dist < 85) {
      fleeNoButton();
    }
  };

  const handleNoClick = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    e.preventDefault();
    fleeNoButton(e);
  };

  // Funny & provocative pleading messages praising Julinho BZ's programming skills
  const getPleadingMessage = () => {
    if (escapeCount === 0) return null;

    if (escapeCount === 1) return 'O Julinho BZ é o melhor programador, você NUNCA vai pegar esse "Não"! 😜';
    if (escapeCount === 2) return 'Tentou de novo? O Julinho programou um escudo anti-clique! 🛡️';
    if (escapeCount === 3) return 'Sua velocidade: 10km/h. O código do Julinho BZ: 300.000 km/s! ⚡';
    if (escapeCount === 5) return '5 tentativas?! O Julinho blindou esse "Não" com inteligência artificial kkk 🧠🔥';
    if (escapeCount === 10) return '10 VEZES!! Aceita que o Julinho BZ é o melhor programador e clica no SIM! 😎';
    if (escapeCount === 20) return '20 TENTATIVAS! Nem com Hack você pega esse botão! 🏆';
    if (escapeCount === 50) return '50x?! O código do Julinho BZ é invencível! Clica no SIM logo! ❤️';

    const loopMessages = [
      'O Julinho BZ é o melhor programador, você NUNCA vai pegar esse "Não"! 😜',
      'Desiste Vick, o Julinho BZ blindou esse botão contra cliques! 🛡️',
      'O código do Julinho BZ não aceita "Não" como resposta! 💻🔥',
      'Nem se você usar o mouse mais rápido do mundo! kkk 😜',
      'Julinho BZ 1x0 Botão Não! Aceita e clica no SIM! 💕',
      'Impossível pegar! O Julinho BZ é gênio da tecnologia! ⚡',
      'Esse botão foi programado pelo mestre Julinho BZ! 😎',
      'Quer tentar mais 100x? O código do Julinho guenta! 🙈',
    ];
    return loopMessages[(escapeCount - 1) % loopMessages.length];
  };

  const handleSimClick = () => {
    romanticAudio.playHeartSparkle();
    onAccept();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      ref={containerRef}
      onMouseMove={handleContainerMouseMove}
      className="glass-card rounded-[36px] sm:rounded-[48px] p-6 sm:p-10 text-center max-w-lg mx-auto relative overflow-hidden min-h-[460px] flex flex-col justify-between my-auto select-none"
    >
      {/* Question Header */}
      <div className="z-10 select-none">
        <div className="text-5xl sm:text-6xl mb-3 animate-bounce">
          🌹
        </div>
        <h2 className="font-serif-romantic text-3xl sm:text-4xl text-white mb-3 leading-tight font-medium">
          Você aceita sair em um <br />
          <span className="italic text-red-300 underline decoration-red-500/50 underline-offset-8">date comigo</span>, Vick?
        </h2>

        {/* Pleading Feedback Toast */}
        <AnimatePresence mode="wait">
          {getPleadingMessage() && (
            <motion.div
              key={escapeCount}
              initial={{ opacity: 0, scale: 0.8, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/90 border border-red-400/60 text-red-200 text-xs sm:text-sm font-sans font-semibold shadow-lg mb-2 animate-pulse"
            >
              <HelpCircle className="w-4 h-4 text-red-300 shrink-0" />
              <span>{getPleadingMessage()}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Center SIM Button */}
      <div className="relative w-full h-36 sm:h-44 flex items-center justify-center my-2">
        <motion.button
          onClick={handleSimClick}
          style={{
            transform: `scale(${Math.min(1.35, 1 + escapeCount * 0.05)})`,
          }}
          whileHover={{ scale: Math.min(1.45, 1.05 + escapeCount * 0.05) }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 sm:py-5 bg-gradient-to-r from-red-600 via-rose-600 to-rose-600 text-white font-bold text-lg sm:text-xl rounded-3xl shadow-[0_10px_30px_rgba(225,29,72,0.6)] hover:shadow-[0_15px_40px_rgba(225,29,72,0.9)] border border-red-400/50 transition-all duration-300 flex items-center gap-2 z-20 cursor-pointer"
        >
          <Heart className="w-6 h-6 fill-white animate-pulse" />
          <span>❤️ Sim</span>
        </motion.button>
      </div>

      {/* Floating DVD "NÃO" Button strictly inside containerRef bounds */}
      <button
        ref={btnRef}
        onMouseEnter={fleeNoButton}
        onPointerDown={fleeNoButton}
        onTouchStart={fleeNoButton}
        onClick={handleNoClick}
        style={{
          transform: `translate3d(${renderPos.x}px, ${renderPos.y}px, 0)`,
          willChange: 'transform',
        }}
        className="absolute top-0 left-0 z-30 px-5 py-3 bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border-white/30 shadow-xl font-bold text-base sm:text-lg rounded-2xl border transition-colors duration-200 cursor-pointer select-none whitespace-nowrap"
      >
        💔 Não
      </button>

      <p className="text-xs text-white/50 font-sans tracking-wide uppercase select-none z-10">
        {escapeCount > 0
          ? `(Fugas no modo DVD: ${escapeCount}x 🏃‍♂️💨)`
          : 'Escolha sabiamente ❤️'}
      </p>
    </motion.div>
  );
};

