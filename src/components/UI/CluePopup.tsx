// CluePopup.tsx
// Slide-up panel that appears when the player clicks a clue hotspot.
// Shows emoji, label, observation note, and a "Catat di Buku!" confirm button.

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, Sparkles } from 'lucide-react';
import type { Clue } from '../../types/location';

interface CluePopupProps {
  clue: Clue | null;
  accentColor: string;
  onConfirm: () => void;
  onClose: () => void;
}

export const CluePopup: React.FC<CluePopupProps> = ({ clue, accentColor, onConfirm, onClose }) => {
  return (
    <AnimatePresence>
      {clue && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="absolute inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Slide-up panel */}
          <motion.div
            key="panel"
            className="absolute bottom-0 left-0 right-0 z-50 rounded-t-3xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0f2c1a 0%, #1a3d26 100%)' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          >
            {/* Accent top bar */}
            <div className="h-1 w-full" style={{ backgroundColor: accentColor }} />

            <div className="px-6 pt-5 pb-6">
              {/* Header row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* Glowing emoji badge */}
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg flex-shrink-0"
                    style={{ backgroundColor: accentColor + '33', border: `2px solid ${accentColor}66` }}
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {clue.emoji}
                  </motion.div>
                  <div>
                    <div
                      className="text-xs font-bold uppercase tracking-widest mb-0.5"
                      style={{ color: accentColor }}
                    >
                      🔍 Petunjuk Ditemukan!
                    </div>
                    <h3 className="text-white font-extrabold text-lg leading-tight">{clue.label}</h3>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-white/40 hover:text-white/80 transition-colors p-1 mt-1"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Observation note card */}
              <div className="bg-amber-50/10 border border-amber-200/20 rounded-2xl p-4 mb-5">
                <p className="text-xs font-bold text-amber-300/80 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <BookOpen size={12} /> Catatan Pengamatan
                </p>
                <p className="text-white/85 text-sm leading-relaxed">{clue.description}</p>
              </div>

              {/* Confirm button */}
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={onConfirm}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl font-bold text-white text-base shadow-xl transition-all"
                style={{
                  background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
                  boxShadow: `0 8px 24px ${accentColor}55`,
                }}
              >
                <Sparkles size={18} />
                Catat di Buku Investigasi!
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
