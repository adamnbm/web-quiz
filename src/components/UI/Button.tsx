import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { useAudio } from '../../audio/AudioContext';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  icon, 
  children, 
  className = '', 
  onMouseEnter,
  onClick,
  ...props 
}) => {
  const { playHoverSFX, playClickSFX } = useAudio();
  const baseStyles = "flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-colors w-full sm:w-auto shadow-lg relative overflow-hidden group";
  
  const variants = {
    primary: "bg-[var(--color-leaf-green)] hover:bg-[var(--color-leaf-light)] text-white",
    secondary: "bg-[var(--color-brown-base)] hover:bg-[var(--color-brown-dark)] text-white",
    outline: "bg-white/80 hover:bg-white text-[var(--color-forest-dark)] border-2 border-[var(--color-leaf-green)] backdrop-blur-sm"
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    playHoverSFX();
    if (onMouseEnter) onMouseEnter(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    playClickSFX();
    if (onClick) onClick(e);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      {...props}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
      {icon && <span className="w-6 h-6 flex items-center justify-center relative z-10">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};
