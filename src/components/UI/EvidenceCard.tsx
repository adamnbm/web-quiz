import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Search } from 'lucide-react';
import type { Evidence } from '../../types/evidence';

interface EvidenceCardProps {
  evidence: Evidence;
  onClick: (evidence: Evidence) => void;
  index: number;
}

export const EvidenceCard: React.FC<EvidenceCardProps> = ({ evidence, onClick, index }) => {
  const isExamined = evidence.status === 'examined';

  return (
    <motion.div
      // Slight random tilt for each card - natural pinned-note look
      style={{ rotate: (index % 2 === 0 ? -2 : 2) + (index * 0.7) }}
      initial={{ opacity: 0, y: 40, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1, type: 'spring', bounce: 0.3 }}
      whileHover={{ 
        scale: 1.08, 
        rotate: 0, 
        y: -8,
        boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.97 }}
      className="relative cursor-pointer"
      onClick={() => onClick(evidence)}
    >
      {/* Pin at top */}
      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-white/60 shadow-md z-10"
        style={{ backgroundColor: evidence.pinColor }}
      />

      {/* Card body – sticky note style */}
      <div className={`
        relative w-40 sm:w-44 md:w-48 bg-amber-50 rounded-sm shadow-xl pt-8 pb-4 px-4 
        border-t-4 transition-colors
        ${isExamined ? 'border-green-400' : 'border-amber-300'}
      `}>
        {/* Examined badge */}
        {isExamined && (
          <div className="absolute top-2 right-2">
            <CheckCircle size={16} className="text-green-500" />
          </div>
        )}

        {/* Illustration emoji */}
        <div className="text-5xl text-center mb-3 select-none">
          {evidence.emoji}
        </div>

        {/* Name */}
        <h3 className="text-center font-bold text-[var(--color-forest-dark)] text-base leading-tight mb-1">
          {evidence.name}
        </h3>

        {/* Short description */}
        <p className="text-center text-xs text-gray-500 leading-snug mb-3">
          {evidence.shortDescription}
        </p>

        {/* Status label */}
        <div className={`
          flex items-center justify-center gap-1 text-xs font-semibold rounded-full px-2 py-1
          ${isExamined 
            ? 'bg-green-100 text-green-700' 
            : 'bg-amber-100 text-amber-700'}
        `}>
          {isExamined ? (
            <><CheckCircle size={12} /> Selesai diperiksa</>
          ) : (
            <><Search size={12} /> Belum diperiksa</>
          )}
        </div>

        {/* Paper texture lines */}
        <div className="absolute inset-x-4 bottom-12 space-y-2 opacity-10 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-px bg-amber-800" />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
