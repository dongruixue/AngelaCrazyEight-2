import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CardData, Suit } from '../types';
import { SUIT_SYMBOLS, SUIT_COLORS } from '../constants';

interface CardProps {
  card: CardData;
  isFaceUp?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  isPlayable?: boolean;
  className?: string;
  layoutId?: string;
}

export const Card: React.FC<CardProps> = ({
  card,
  isFaceUp = true,
  onClick,
  disabled = false,
  isPlayable = false,
  className = '',
  layoutId,
}) => {
  const isRed = card.suit === 'hearts' || card.suit === 'diamonds';

  return (
    <motion.div
      layoutId={layoutId}
      whileHover={isPlayable && !disabled ? { y: -20, scale: 1.05 } : {}}
      whileTap={isPlayable && !disabled ? { scale: 0.95 } : {}}
      onClick={!disabled ? onClick : undefined}
      className={`
        relative w-24 h-36 sm:w-28 sm:h-40 rounded-xl cursor-pointer select-none
        transition-shadow duration-200
        ${isFaceUp ? 'bg-white' : 'bg-zinc-800'}
        ${isPlayable && !disabled ? 'ring-4 ring-emerald-400/50 shadow-lg shadow-emerald-500/20' : 'card-shadow'}
        ${disabled ? 'opacity-80 cursor-not-allowed' : ''}
        ${className}
      `}
    >
      <AnimatePresence mode="wait">
        {isFaceUp ? (
          <motion.div
            key="front"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full p-2 flex flex-col justify-between"
          >
            <div className={`flex flex-col items-start leading-none ${SUIT_COLORS[card.suit]}`}>
              <span className="text-lg font-bold font-mono">{card.rank}</span>
              <span className="text-xl">{SUIT_SYMBOLS[card.suit]}</span>
            </div>
            
            <div className={`flex justify-center items-center text-4xl ${SUIT_COLORS[card.suit]}`}>
              {SUIT_SYMBOLS[card.suit]}
            </div>

            <div className={`flex flex-col items-end leading-none rotate-180 ${SUIT_COLORS[card.suit]}`}>
              <span className="text-lg font-bold font-mono">{card.rank}</span>
              <span className="text-xl">{SUIT_SYMBOLS[card.suit]}</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full rounded-xl border-4 border-zinc-700 flex items-center justify-center overflow-hidden"
          >
            <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
              <div className="w-12 h-12 border-2 border-zinc-700 rounded-full flex items-center justify-center opacity-20">
                <div className="w-8 h-8 border-2 border-zinc-700 rounded-full" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
