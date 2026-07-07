// LocationCard.tsx
// Displays a single investigation location on the board.
// Shows scene identity, clue progress, completion state, and entry CTA.

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle, Lock, Search } from 'lucide-react';
import type { LocationScene } from '../../types/location';

interface LocationCardProps {
  scene: LocationScene;
  cluesFound: number;
  totalClues: number;
  index: number;
  onClick: () => void;
}

// Decorative emoji for each scene type
const SCENE_DECORATIONS: Record<string, { emoji: string; bg: string }> = {
  rumput:   { emoji: '🌿', bg: 'from-green-800/60 to-green-600/40' },
  belalang: { emoji: '🦗', bg: 'from-yellow-800/60 to-yellow-600/40' },
  katak:    { emoji: '🐸', bg: 'from-blue-800/60 to-blue-600/40' },
  ular:     { emoji: '🐍', bg: 'from-red-900/60 to-red-700/40' },
};

export const LocationCard: React.FC<LocationCardProps> = ({
  scene,
  cluesFound,
  totalClues,
  index,
  onClick,
}) => {
  const isComplete = cluesFound >= totalClues;
  const isStarted  = cluesFound > 0;
  const progress   = totalClues > 0 ? (cluesFound / totalClues) * 100 : 0;
  const deco       = SCENE_DECORATIONS[scene.id] ?? { emoji: '🔍', bg: 'from-gray-800/60 to-gray-600/40' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: index * 0.1, type: 'spring', bounce: 0.3 }}
      whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="relative cursor-pointer rounded-2xl overflow-hidden shadow-xl border border-white/10"
      style={{ borderColor: isComplete ? scene.accentColor + '88' : undefined }}
    >
      {/* Illustrated "thumbnail" area */}
      <div
        className={`relative h-28 bg-gradient-to-br ${deco.bg} flex items-center justify-center overflow-hidden`}
        style={{ backgroundImage: `url(${scene.backgroundAsset})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {/* Dark tint overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Completion badge */}
        {isComplete && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="absolute top-2 right-2 bg-green-500 rounded-full p-1 shadow-lg"
          >
            <CheckCircle size={16} className="text-white" />
          </motion.div>
        )}

        {/* Big scene emoji */}
        <motion.span
          className="relative z-10 text-5xl drop-shadow-lg select-none"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.8 }}
        >
          {deco.emoji}
        </motion.span>

        {/* Location name badge */}
        <div className="absolute bottom-0 left-0 right-0 px-3 py-1.5 bg-black/50 backdrop-blur-sm">
          <p className="text-white font-bold text-sm truncate">{scene.name}</p>
        </div>
      </div>

      {/* Info area */}
      <div className="bg-[#1a2e1a]/90 backdrop-blur-sm px-4 py-3 flex flex-col gap-2">
        <p className="text-white/60 text-xs leading-snug">{scene.subtitle}</p>

        {/* Progress bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1" style={{ color: scene.accentColor }}>
            <span className="flex items-center gap-1">
              <MapPin size={11} /> Petunjuk
            </span>
            <span>{cluesFound} / {totalClues}</span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: scene.accentColor }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* CTA label */}
        <div className="flex items-center justify-between mt-1">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{
              backgroundColor: isComplete ? '#16a34a22' : isStarted ? '#f59e0b22' : '#ffffff15',
              color: isComplete ? '#4ade80' : isStarted ? '#fbbf24' : '#ffffff80',
            }}
          >
            {isComplete ? '✅ Selesai' : isStarted ? '🔎 Lanjutkan' : '🔍 Mulai Selidiki'}
          </span>
          {isComplete
            ? <CheckCircle size={16} className="text-green-400" />
            : isStarted
            ? <Search size={16} className="text-yellow-400" />
            : <Lock size={16} className="text-white/30" />}
        </div>
      </div>
    </motion.div>
  );
};
