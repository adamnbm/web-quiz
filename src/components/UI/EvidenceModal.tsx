import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, BookOpen } from 'lucide-react';
import type { Evidence } from '../../types/evidence';
import { useAudio } from '../../audio/AudioContext';

interface EvidenceModalProps {
  evidence: Evidence | null;
  onClose: () => void;
  onMarkExamined: (id: string) => void;
}

export const EvidenceModal: React.FC<EvidenceModalProps> = ({ 
  evidence, 
  onClose, 
  onMarkExamined 
}) => {
  const { playClickSFX, playPaperSFX } = useAudio();
  const isExamined = evidence?.status === 'examined';

  const handleMarkExamined = () => {
    if (evidence && !isExamined) {
      playPaperSFX();
      onMarkExamined(evidence.id);
    }
  };

  return (
    <AnimatePresence>
      {evidence && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { playClickSFX(); onClose(); }}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}
          >
            <div
              className="relative w-full max-w-md bg-amber-50 rounded-2xl shadow-2xl pointer-events-auto overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top accent stripe in pin color */}
              <div className="h-2 w-full" style={{ backgroundColor: evidence.pinColor }} />

              {/* Close button */}
              <button
                onClick={() => { playClickSFX(); onClose(); }}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/70 hover:bg-white text-gray-500 hover:text-gray-800 transition-colors shadow"
              >
                <X size={18} />
              </button>

              <div className="p-8 pt-6">
                {/* Large emoji illustration */}
                <motion.div
                  className="text-8xl text-center mb-4 select-none"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {evidence.emoji}
                </motion.div>

                {/* Name */}
                <h2 className="text-center text-3xl font-extrabold text-[var(--color-forest-dark)] mb-1">
                  {evidence.name}
                </h2>
                <p className="text-center text-sm text-gray-500 mb-6">
                  {evidence.shortDescription}
                </p>

                {/* Observation note */}
                <div className="bg-yellow-100 border-l-4 border-yellow-400 rounded-xl p-4 mb-6 flex gap-3">
                  <BookOpen size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-yellow-700 uppercase tracking-wide mb-1">
                      Catatan Observasi
                    </p>
                    <p className="text-sm text-[var(--color-forest-dark)] leading-relaxed font-medium">
                      "{evidence.observationNote}"
                    </p>
                  </div>
                </div>

                {/* Action button */}
                {isExamined ? (
                  <div className="flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-green-100 text-green-700 font-bold">
                    <CheckCircle size={20} />
                    Sudah diperiksa
                  </div>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleMarkExamined}
                    className="w-full py-3 px-6 rounded-xl bg-[var(--color-leaf-green)] hover:bg-[var(--color-leaf-light)] text-white font-bold text-base shadow-lg transition-colors"
                  >
                    📋 Catat Bukti Ini
                  </motion.button>
                )}
              </div>

              {/* Paper lines texture */}
              <div className="absolute inset-0 pointer-events-none opacity-5">
                {[...Array(20)].map((_, i) => (
                  <div key={i} className="h-px bg-amber-800" style={{ marginTop: `${i * 28 + 20}px` }} />
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
