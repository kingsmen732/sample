import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import closeIcon from '../assets/Dev File/close.svg';

export interface CardData {
    id: number;
    title: string;
    image: string;
    progress?: number;
    tag?: string;
    description?: string;
    seasons?: number;
    language?: string;
    category?: string;
    duration?: string;
    tags?: string[];
}

interface CardModalProps {
    card: CardData | null;
    onClose: () => void;
    relatedCards?: CardData[];
    onCardClick?: (card: CardData) => void;
}

export const CardModal: React.FC<CardModalProps> = ({ card, onClose, relatedCards = [], onCardClick }) => {
    // Lock body scroll when modal is open
    useEffect(() => {
        if (card) {
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [card]);

    // Close on Escape key
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    const description = card?.description ||
        "Get on the fast track to a career in Data Analytics. In this certificate program, you'll learn in-demand skills, and get AI training from Google experts. Learn at your own pace, no degree or experience required.";
    const duration = card?.duration || '1 hr 30 m';
    const language = card?.language || 'English';
    const tags = card?.tags || ['nine places theory', 'practical learning', 'practical learning'];

    return (
        <AnimatePresence>
            {card && (
                /* Full-screen backdrop */
                <motion.div
                    className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto py-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                >
                    {/* Dark overlay */}
                    <div className="fixed inset-0 bg-black/70" onClick={onClose} />

                    {/* Modal content */}
                    <motion.div
                        className="relative z-10 w-full max-w-[850px] rounded-xl overflow-hidden shadow-2xl"
                        initial={{ scale: 0.9, opacity: 0, y: 40 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 40 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                        {/* ─── Hero Image Area ─── */}
                        <div className="relative w-full aspect-[16/9] overflow-hidden">
                            <img
                                src={card.image}
                                alt={card.title}
                                className="w-full h-full object-cover"
                            />
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-transparent" />

                            {/* Close button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#181818]/80 border border-white/20 flex items-center justify-center text-white hover:bg-[#181818] transition-colors"
                                aria-label="Close"
                            >
                                <img src={closeIcon} alt="Close" className="w-4 h-4 invert" />
                            </button>

                            {/* Title & metadata overlay on image */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 pb-6">
                                <h2 className="font-serif font-bold text-3xl md:text-4xl text-white mb-3 drop-shadow-lg">
                                    {card.title}
                                </h2>

                                {/* Metadata row */}
                                <div className="flex items-center gap-3 text-sm text-white/80 mb-4">
                                    <span>{duration}</span>
                                    <span className="text-white/40">|</span>
                                    <span>{language}</span>
                                </div>

                                {/* Description */}
                                <p className="text-white/80 text-sm leading-relaxed max-w-xl mb-4">
                                    {description}
                                </p>

                                {/* Tags */}
                                <div className="flex items-center gap-2 text-sm text-white/70 mb-6">
                                    {tags.map((t, i) => (
                                        <React.Fragment key={i}>
                                            {i > 0 && <span className="text-white/40">•</span>}
                                            <span>{t}</span>
                                        </React.Fragment>
                                    ))}
                                </div>

                                {/* Action buttons */}
                                <div className="flex items-center gap-3">
                                    <button className="flex items-center gap-2 bg-[#D6A562] hover:bg-[#c4924e] text-white px-5 py-2.5 rounded-full transition-colors">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                            <polygon points="5,3 19,12 5,21" />
                                        </svg>
                                        <span className="font-semibold text-sm">Play</span>
                                    </button>
                                    <button className="w-10 h-10 rounded-full border-2 border-white/40 flex items-center justify-center text-white hover:border-white transition-colors">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="12" y1="5" x2="12" y2="19" />
                                            <line x1="5" y1="12" x2="19" y2="12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* ─── More Like This Section ─── */}
                        <div className="bg-white dark:bg-[#f5f5f5] px-8 py-6">
                            <h3 className="font-serif font-bold text-xl text-zinc-900 mb-4">More like this</h3>

                            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
                                {relatedCards.map((related) => (
                                    <div
                                        key={related.id + '-' + related.image}
                                        className="flex-shrink-0 w-[200px] rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-lg transition-shadow group/related"
                                        onClick={() => onCardClick?.(related)}
                                    >
                                        <div className="relative h-[130px] overflow-hidden">
                                            <img
                                                src={related.image}
                                                alt={related.title}
                                                className="w-full h-full object-cover group-hover/related:scale-105 transition-transform duration-300"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                            <div className="absolute bottom-2 left-3 right-3">
                                                <span className="text-white text-xs font-semibold drop-shadow-lg">{related.title}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
