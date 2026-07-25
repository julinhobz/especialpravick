@import "tailwindcss";

@layer utilities {
  .font-greatvibes {
    font-family: 'Great Vibes', cursive;
  }
  .font-dancing {
    font-family: 'Dancing Script', cursive;
  }
  .font-serif-romantic {
    font-family: 'Playfair Display', Georgia, serif;
  }
  .font-cinzel {
    font-family: 'Cinzel', serif;
  }
  .font-sans {
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  
  .glass-card {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 40px 100px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.25);
  }

  .glass-hud {
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }

  .glass-modal {
    background: rgba(26, 3, 3, 0.92);
    backdrop-filter: blur(28px);
    -webkit-backdrop-filter: blur(28px);
    border: 1px solid rgba(244, 63, 94, 0.4);
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8), 0 0 40px rgba(225, 29, 72, 0.3);
  }

  .glow-rose {
    box-shadow: 0 0 25px rgba(225, 29, 72, 0.6), 0 0 50px rgba(244, 63, 94, 0.3);
  }

  .glow-gold {
    box-shadow: 0 0 20px rgba(251, 191, 36, 0.5), 0 0 40px rgba(245, 158, 11, 0.25);
  }

  .text-glow {
    text-shadow: 0 0 12px rgba(244, 63, 94, 0.8), 0 0 25px rgba(225, 29, 72, 0.4);
  }

  .text-glow-gold {
    text-shadow: 0 0 12px rgba(252, 211, 77, 0.8), 0 0 20px rgba(245, 158, 11, 0.5);
  }
}

@keyframes pulseGlow {
  0%, 100% {
    box-shadow: 0 0 15px rgba(244, 63, 94, 0.5), 0 0 30px rgba(225, 29, 72, 0.3);
  }
  50% {
    box-shadow: 0 0 30px rgba(244, 63, 94, 0.9), 0 0 60px rgba(225, 29, 72, 0.6);
  }
}

.animate-glow-pulse {
  animation: pulseGlow 2.5s infinite ease-in-out;
}

@keyframes floatGentle {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-8px) rotate(3deg);
  }
}

.animate-float-gentle {
  animation: floatGentle 4s infinite ease-in-out;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #20050b;
}
::-webkit-scrollbar-thumb {
  background: #e11d48;
  border-radius: 9999px;
}
