import React from 'react';
import roseImage from '../assets/images/romantic_roses_corner_1784955247263.jpg';

export const LateralRoses: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Top Left Rose Bouquet Frame */}
      <div className="absolute -top-12 -left-12 md:-top-16 md:-left-16 w-44 h-44 md:w-64 md:h-64 opacity-80 mix-blend-screen transition-transform duration-700 hover:scale-105">
        <img
          src={roseImage}
          alt="Rosas Vermelhas"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-full filter drop-shadow-[0_0_20px_rgba(225,29,72,0.6)]"
        />
      </div>

      {/* Top Right Rose Bouquet Frame */}
      <div className="absolute -top-12 -right-12 md:-top-16 md:-right-16 w-44 h-44 md:w-64 md:h-64 opacity-80 mix-blend-screen transform scale-x-[-1] transition-transform duration-700 hover:scale-105">
        <img
          src={roseImage}
          alt="Rosas Vermelhas"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-full filter drop-shadow-[0_0_20px_rgba(225,29,72,0.6)]"
        />
      </div>

      {/* Bottom Left Roses */}
      <div className="absolute -bottom-16 -left-16 md:-bottom-20 md:-left-20 w-48 h-48 md:w-72 md:h-72 opacity-75 mix-blend-screen transform rotate-45">
        <img
          src={roseImage}
          alt="Rosas Vermelhas"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-full filter drop-shadow-[0_0_25px_rgba(225,29,72,0.7)]"
        />
      </div>

      {/* Bottom Right Roses */}
      <div className="absolute -bottom-16 -right-16 md:-bottom-20 md:-right-20 w-48 h-48 md:w-72 md:h-72 opacity-75 mix-blend-screen transform rotate-[-45deg] scale-x-[-1]">
        <img
          src={roseImage}
          alt="Rosas Vermelhas"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-full filter drop-shadow-[0_0_25px_rgba(225,29,72,0.7)]"
        />
      </div>

      {/* Side Decorative Rose Emoji Glows */}
      <div className="hidden lg:block absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-12 text-3xl opacity-60 filter drop-shadow-[0_0_12px_rgba(244,63,94,0.8)] animate-pulse">
        <span>🌹</span>
        <span>🥀</span>
        <span>🌹</span>
      </div>

      <div className="hidden lg:block absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-12 text-3xl opacity-60 filter drop-shadow-[0_0_12px_rgba(244,63,94,0.8)] animate-pulse">
        <span>🌹</span>
        <span>🥀</span>
        <span>🌹</span>
      </div>
    </div>
  );
};
