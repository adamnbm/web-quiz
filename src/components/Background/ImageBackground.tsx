import React from 'react';
import { motion } from 'framer-motion';

interface ImageBackgroundProps {
  imageSrc: string;
  children?: React.ReactNode;
}

export const ImageBackground: React.FC<ImageBackgroundProps> = ({ 
  imageSrc, 
  children 
}) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--color-forest-dark)]">
      {/* Base Image Background */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />
      
      {/* Subtle overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[var(--color-forest-dark)]/70 z-0" />

      {/* Moving Fog Layers */}
      <motion.div 
        className="absolute bottom-0 w-[200%] h-1/2 bg-gradient-to-t from-[var(--color-forest-dark)]/80 via-white/10 to-transparent z-0 pointer-events-none"
        animate={{ x: ["0%", "-50%", "0%"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        style={{ filter: 'blur(20px)' }}
      />
      <motion.div 
        className="absolute top-1/4 w-[200%] h-1/3 bg-gradient-to-b from-white/5 via-white/10 to-transparent z-0 pointer-events-none"
        animate={{ x: ["-50%", "0%", "-50%"] }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        style={{ filter: 'blur(30px)' }}
      />

      {/* Ambient Light Rays */}
      <motion.div 
        className="absolute -top-32 left-1/4 w-1/2 h-full bg-[conic-gradient(from_0deg_at_50%_0%,_transparent_0deg,_rgba(255,255,255,0.1)_20deg,_transparent_40deg)] z-0 pointer-events-none origin-top"
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
          rotate: [-5, 5, -5] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Glowing Particles (Fireflies/Spores) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1.5 h-1.5 bg-[var(--color-leaf-light)] rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0,
              scale: 0
            }}
            animate={{ 
              y: [null, Math.random() * -100 - 50],
              opacity: [0, 0.8, 0],
              scale: [0, 1.5, 0],
              x: [null, (Math.random() - 0.5) * 100]
            }}
            transition={{ 
              duration: Math.random() * 4 + 4, 
              repeat: Infinity, 
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
            style={{ boxShadow: '0 0 8px 2px var(--color-leaf-light)' }}
          />
        ))}
      </div>

      {/* Falling Leaves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={`leaf-${i}`}
            className="absolute w-4 h-4 bg-[var(--color-leaf-green)]/40 rounded-full blur-[1px]"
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
              duration: Math.random() * 6 + 6, 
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
