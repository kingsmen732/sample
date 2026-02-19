import React from 'react';
import logo from '../assets/logo.png';
import avatar from '../assets/avatar.jpg';
import languageIcon from '../assets/Dev File/language.svg';
import chevronRight from '../assets/Dev File/chevron right.svg';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between px-10 py-4 bg-transparent absolute top-0 left-0 right-0 z-50">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Jiugong Logo" className="h-10 w-10 rounded-full object-cover" />
          <span className="text-zinc-900 dark:text-white font-serif font-bold text-lg">jiugong international</span>
        </div>
        <nav className="flex items-center gap-6">
          <a href="#" className="text-zinc-900 dark:text-white font-sans font-semibold text-sm hover:text-primary transition-colors">Home</a>
          <a href="#" className="text-zinc-900 dark:text-white font-sans font-semibold text-sm hover:text-primary transition-colors">Categories</a>
          <a href="#" className="text-zinc-900 dark:text-white font-sans font-semibold text-sm hover:text-primary transition-colors">New Releases</a>
          <a href="#" className="text-zinc-900 dark:text-white font-sans font-semibold text-sm hover:text-primary transition-colors">My List</a>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20 rounded-full transition-colors">
          <img src="/src/assets/icons/search.png" alt="Search" className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 border border-black/20 dark:border-white/20 rounded-full px-3 py-1 bg-black/5 dark:bg-white/5">
          <div className="w-4 h-4 rounded-full border border-zinc-900 dark:border-white flex items-center justify-center overflow-hidden">
            <img src={languageIcon} alt="Lang" className="w-full h-full object-cover" />
          </div>
          <span className="text-zinc-900 dark:text-white font-sans font-semibold text-sm">english</span>
          <img src={chevronRight} alt="Dropdown" className="w-3 h-3 rotate-90 opacity-70 invert dark:invert-0" />
        </div>

        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-black/20 dark:border-white/20">
          <img src={avatar} alt="User Avatar" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
};
