import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTypewriter } from '../../hooks/useTypewriter';
import { useAudio } from '../../audio/AudioContext';
import { ChevronRight, FastForward } from 'lucide-react';

interface DialogBoxProps {
  characterName: string;
  text: string;
  onComplete: () => void;
  isLastLine?: boolean;
}

export const DialogBox: React.FC<DialogBoxProps> = ({
  characterName,
  text,
  onComplete,
  isLastLine = false
}) => {
  const { displayedText, isTyping, skipTyping } = useTypewriter(text, 40);
  const { playHoverSFX, playClickSFX } = useAudio();
  const [canAdvance, setCanAdvance] = useState(false);

  useEffect(() => {
    if (!isTyping) {
      // Small delay before allowing to advance to prevent accidental double-clicks
      const timer = setTimeout(() => setCanAdvance(true), 200);
      return () => clearTimeout(timer);
    } else {
      setCanAdvance(false);
    }
  }, [isTyping]);

  const handleInteract = () => {
    if (isTyping) {
      skipTyping();
      playClickSFX();
    } else if (canAdvance) {
      playClickSFX();
      onComplete();
    }
  };

  return (
    <div className="w-full relative">
      <motion.div 
        className="w-full relative"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
      >
        {/* Character Name Badge */}
        <div className="absolute -top-10 left-6 md:left-10 bg-[var(--color-forest-dark)] text-white px-6 py-2 rounded-t-xl rounded-br-xl font-bold text-lg shadow-xl border-2 border-[var(--color-leaf-light)] tracking-wide">
          🤖 {characterName}
        </div>

        {/* Main Dialog Box */}
        <div 
          className="w-full bg-[var(--color-forest-dark)]/85 backdrop-blur-xl border-2 border-[var(--color-leaf-light)]/40 rounded-3xl rounded-tl-none p-6 md:p-8 pt-10 shadow-2xl cursor-pointer transition-colors hover:bg-[var(--color-forest-dark)]/90"
          onClick={handleInteract}
          onMouseEnter={playHoverSFX}
        >
          <p className="text-xl md:text-2xl font-medium text-white leading-relaxed min-h-[5rem]">
            {displayedText}
          </p>

          {/* Indicators */}
          <div className="mt-4 flex justify-end items-center gap-2">
            <AnimatePresence>
              {isTyping ? (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white/70 text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  onClick={(e) => { e.stopPropagation(); skipTyping(); playClickSFX(); }}
                >
                  <FastForward size={14} /> Skip
                </motion.button>
              ) : (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1 bg-white text-[var(--color-forest-dark)] font-bold px-5 py-2 rounded-xl shadow-lg hover:bg-[var(--color-leaf-light)] hover:text-white transition-colors"
                  onClick={(e) => { e.stopPropagation(); if (canAdvance) { playClickSFX(); onComplete(); } }}
                >
                  {isLastLine ? 'Selesai' : 'Lanjut'} <ChevronRight size={18} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
