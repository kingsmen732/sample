import React from 'react';
import logo from '../assets/logo.png';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#222222] text-zinc-600 dark:text-[#B5B5B5] py-16 px-10 border-t border-black/10 dark:border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <img src={logo} alt="Jiugong Logo" className="h-8 w-8 rounded-full object-cover" />
            <div className="flex gap-1">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-2 h-2 bg-[#281942] rotate-45"></div>
              ))}
            </div>
          </div>
          <h3 className="text-zinc-900 dark:text-white font-serif font-bold text-2xl mb-4">JGedustream</h3>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-zinc-900 dark:text-white font-sans font-semibold text-lg mb-6">Explore</h4>
          <ul className="space-y-4 font-sans font-medium text-sm">
            <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Categories</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-zinc-900 dark:text-white font-sans font-semibold text-lg mb-6">Support</h4>
          <ul className="space-y-4 font-sans font-medium text-sm">
            <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-end">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-4 border border-zinc-600 dark:border-[#B5B5B5] rounded-full flex items-center justify-center text-[10px]">c</div>
            <span className="font-sans font-medium text-xs">JGedustream. All rights reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
