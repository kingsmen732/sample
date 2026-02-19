import React from 'react';

interface CardProps {
  image: string;
  title: string;
  progress?: number;
  tag?: string;
  rank?: number;
  variant?: 'default' | 'wide';
  description?: string;
  seasons?: number;
  language?: string;
  category?: string;
  onClick?: () => void;
  isFirst?: boolean;
}

export const Card: React.FC<CardProps> = ({
  image,
  title,
  progress,
  tag,
  rank,
  description = 'Get on the fast track to a career in Data Analytics. In this certificate program, you\'ll learn in-demand skills, and get AI training from Google experts.',
  seasons = 2,
  language = 'English',
  category = 'foundational introduction',
  onClick,
  isFirst = false,
}) => {
  return (
    /* Outer wrapper — keeps original size in document flow, never changes */
    <div className={`relative group cursor-pointer flex-shrink-0 ${rank ? 'w-[342px]' : 'w-[294px]'} h-[180px] hover:z-50`} onClick={onClick}>
      {rank && (
        <div className="absolute -left-4 top-0 text-[150px] font-serif font-bold text-[#B5B5B5]/20 leading-none z-0">
          {rank}
        </div>
      )}

      {/*
        Floating card — uses transform: scale() for uniform size increase.
        The entire card (image + info panel) is ONE element that:
        - Sits at the original size by default
        - On hover: scales up uniformly via transform (no layout shift)
        - The info panel is revealed inside the same scaled container
        - origin-center keeps it centered during scale
      */}
      <div
        className={`
          absolute inset-0
          z-10
          transition-transform duration-300 ease-out
          ${isFirst ? 'origin-left' : 'origin-center'}
          group-hover:scale-[1.35]
          ${rank ? 'ml-12' : ''}
        `}
      >
        {/* Card body — themed card */}
        <div className="
          relative
          bg-white dark:bg-zinc-900
          rounded-xl
          overflow-hidden
          group-hover:shadow-[0_8px_40px_rgba(0,0,0,0.25)] dark:group-hover:shadow-[0_8px_40px_rgba(0,0,0,0.6)]
          transition-shadow duration-300
        ">
          {/* Image Section */}
          <div className="relative h-[180px] overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Title on image */}
            <div className="absolute bottom-3 left-3 right-3">
              <h3 className="font-sans font-bold text-sm text-white drop-shadow-lg leading-tight">{title}</h3>
            </div>

            {/* Progress Bar */}
            {progress !== undefined && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-zinc-700/50">
                <div className="h-full bg-[#D6A562]" style={{ width: `${progress}%` }} />
              </div>
            )}

            {/* Tag */}
            {tag && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#D6A562] py-[2px] px-4 rounded-b-lg">
                <span className="text-white font-sans font-semibold text-[8px] uppercase tracking-wide">{tag}</span>
              </div>
            )}
          </div>

          {/* Expandable Info Panel — slides down inside the card body */}
          <div
            className="
              max-h-0 group-hover:max-h-[220px]
              overflow-hidden
              transition-[max-height] duration-300 ease-out
              bg-[#f5f5f5] dark:bg-[#181818]
            "
          >
            <div className="p-3">
              {/* Title */}
              <h3 className="font-sans font-bold text-xs text-zinc-900 dark:text-white mb-1.5">{title}</h3>

              {/* Metadata row */}
              <div className="flex items-center gap-1.5 text-[9px] text-zinc-500 dark:text-zinc-400 mb-2">
                <span>{seasons} Seasons</span>
                <span className="text-zinc-400 dark:text-zinc-600">•</span>
                <span>{language}</span>
                <span className="text-zinc-400 dark:text-zinc-600">•</span>
                <span>{category}</span>
              </div>

              {/* Description */}
              <p className="text-zinc-500 dark:text-zinc-400 text-[10px] leading-relaxed mb-2 line-clamp-3">
                {description}
              </p>

              {/* Action row */}
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 bg-zinc-900 dark:bg-white text-white dark:text-black px-3 py-1 rounded-md text-[10px] font-semibold hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors">
                  ▶ Play
                </button>
                <a href="#" className="text-[#D6A562] text-[10px] font-medium hover:underline inline-flex items-center gap-0.5">
                  learn more
                  <span className="text-xs">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
