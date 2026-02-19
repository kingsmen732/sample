import React from 'react';
import heroBg from '../assets/hero-bg.jpg';
import infoIcon from '../assets/Dev File/info.svg';

export const Hero: React.FC = () => {
  return (
    <div className="relative w-full h-[80vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Hero Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent dark:from-[#222222]"></div>
      </div>

      {/* Content */}
      <div className="absolute bottom-20 left-10 max-w-xl">
        <h1 className="text-white font-serif font-bold text-5xl mb-6 leading-tight">
          Featured Content Title
        </h1>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-[#D6A562] text-white px-6 py-3 rounded-2xl hover:bg-[#c4924e] transition-colors">
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
              <img src="/src/assets/icons/play.png" alt="Play" className="w-3 h-3" />
            </div>
            <span className="font-sans font-semibold text-sm uppercase tracking-wide">Play</span>
          </button>

          <button className="flex items-center gap-2 bg-[#FAFAFA] text-[#222222] px-6 py-3 rounded-2xl border border-[#EFEFEF] hover:bg-gray-100 transition-colors">
            <img src={infoIcon} alt="Info" className="w-5 h-5 opacity-80" />
            <span className="font-sans font-semibold text-sm uppercase tracking-wide">More info</span>
          </button>
        </div>
      </div>
    </div>
  );
};
