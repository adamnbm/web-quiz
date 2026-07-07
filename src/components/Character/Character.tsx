import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CharacterProps {
  imageSrc: string;
  altText: string;
  className?: string;
  isWaving?: boolean;
  isBlinking?: boolean;
  speechText?: string;
}

export const Character: React.FC<CharacterProps> = ({ 
  imageSrc, 
  altText, 
  className = '',
  isWaving = false,
  isBlinking: _isBlinking = false,
  speechText
}) => {
  const [showSpeechBubble, setShowSpeechBubble] = useState(false);

  useEffect(() => {
    if (speechText) {
      const timer = setTimeout(() => setShowSpeechBubble(true), 2000);
      return () => clearTimeout(timer);
    } else {
      setShowSpeechBubble(false);
    }
  }, [speechText]);

  // Gentle, minimal animation variants
  const idleAnimation = {
    y: [0, -8, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut" as const,
    }
  };

  const wavingAnimation = {
    y: [0, -5, 0],
    rotate: [0, -5, 3, -5, 3, 0],
    transition: {
      y: { duration: 3, repeat: Infinity, ease: "easeInOut" as const },
      rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" as const },
    }
  };

  return (
    <div className={`relative ${className} flex flex-col items-center justify-end`}>
      <AnimatePresence>
        {showSpeechBubble && speechText && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 bg-white/90 backdrop-blur-md text-[var(--color-forest-dark)] p-4 rounded-2xl shadow-xl z-20 text-center font-semibold"
          >
            "{speechText}"
            {/* Speech bubble tail */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-t-[15px] border-t-white/90 border-r-[10px] border-r-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={isWaving ? wavingAnimation : idleAnimation}
        className="w-full h-full relative z-10 origin-bottom"
      >
        <img 
          src={imageSrc} 
          alt={altText} 
          className="w-full h-auto object-contain drop-shadow-2xl"
        />
      </motion.div>

      {/* Ground Shadow */}
      <motion.div 
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-6 bg-black/20 rounded-[100%] blur-md z-0 pointer-events-none"
        animate={{ scale: [1, 0.9, 1], opacity: [0.3, 0.2, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};
