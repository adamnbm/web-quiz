import React from 'react';
import { motion } from 'framer-motion';

interface UnhealthyForestProps {
  imageSrc: string;
  children?: React.ReactNode;
}

export const UnhealthyForest: React.FC<UnhealthyForestProps> = ({ 
  imageSrc, 
  children 
}) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--color-brown-dark)]">
      {/* Base Image Background */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />
      
      {/* Sepia/Dusty overlay for unhealthy look */}
      <div className="absolute inset-0 bg-amber-900/20 mix-blend-multiply z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[var(--color-brown-dark)]/80 z-0 pointer-events-none" />

      {/* Slight moving fog (dusty color) */}
      <motion.div 
        className="absolute bottom-0 w-[200%] h-1/2 bg-gradient-to-t from-[var(--color-brown-dark)]/60 via-amber-700/10 to-transparent z-0 pointer-events-none"
        animate={{ x: ["0%", "-50%", "0%"] }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
        style={{ filter: 'blur(25px)' }}
      />

      {/* Floating Dust Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={`dust-${i}`}
            className="absolute w-1 h-1 bg-amber-100/50 rounded-full blur-[0.5px]"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{ 
              y: [null, Math.random() * -150 - 50],
              opacity: [0, 0.6, 0],
              x: [null, (Math.random() - 0.5) * 150]
            }}
            transition={{ 
              duration: Math.random() * 6 + 6, 
              repeat: Infinity, 
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Falling Dry Leaves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`dry-leaf-${i}`}
            className="absolute w-3 h-3 bg-amber-700/60 rounded-full blur-[1px]"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: -20,
              rotate: 0 
            }}
            animate={{ 
              x: `calc(${Math.random() * 100}vw + ${(Math.random() - 0.5) * 200}px)`, 
              y: window.innerHeight + 20,
              rotate: 360
            }}
            transition={{ 
              duration: Math.random() * 5 + 5, 
              repeat: Infinity, 
              delay: Math.random() * 5,
              ease: "linear"
            }}
            style={{
              clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)"
            }}
          />
        ))}
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 h-full w-full">
        {children}
      </div>
    </div>
  );
};
