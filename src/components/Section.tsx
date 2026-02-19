import React, { useRef } from 'react';
import chevronRight from '../assets/Dev File/chevron right.svg';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  gap?: string;
}

export const Section: React.FC<SectionProps> = ({ title, children, gap = 'gap-6' }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -300 : 300;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-3 pl-10 overflow-x-clip">
      <div className="flex items-center justify-between pr-10 mb-6">
        <h2 className="text-zinc-900 dark:text-white font-serif font-bold text-2xl">{title}</h2>
        <div className="flex gap-2">
          <button onClick={() => scroll('left')} className="p-2 rounded-full bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-900 dark:text-white transition-colors">
            <img src={chevronRight} alt="Prev" className="w-5 h-5 rotate-180 invert dark:invert-0" />
          </button>
          <button onClick={() => scroll('right')} className="p-2 rounded-full bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-900 dark:text-white transition-colors">
            <img src={chevronRight} alt="Next" className="w-5 h-5 invert dark:invert-0" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className={`flex ${gap} overflow-x-auto pb-96 -mb-[352px] scrollbar-hide pr-10 pt-10 -mt-10`}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {children}
      </div>
    </div>
  );
};
